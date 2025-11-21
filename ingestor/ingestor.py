import sqlite3
import time

import pandas as pd
import re
import os
from sqlalchemy import create_engine
from sqlalchemy.exc import OperationalError

# load the CSV file into a pandas DataFrame
script_dr = os.path.dirname(os.path.abspath(__file__))
df = pd.read_csv(os.path.join(script_dr, "data", "odef_v3.csv"))


## french school classifier ##

# produces standardized text to compare names reliably
def clean_text(s):
    if not isinstance(s, str):
        return ""
    s = s.upper() # make uppercase
    s = s.strip() # removes any leading and trailing whitespaces

    # keep letters, numbers and spaces
    s = re.sub(r"[^A-Z0-9 ]", " ", s)
    s = re.sub(r"\s+", " ", s)
    return s

# create two new cleaned columns in dataframe
df["name_clean"] = df["facility_name"].apply(clean_text)
df["board_clean"] = df["authority_name"].apply(clean_text)

# school name contains ECOLE / ÉCOLE
df["rule_name_ecole"] = df["name_clean"].str.contains(r"\bECOLE\b", na=False, regex=True)

# school name has FI-ish keywords
df["rule_name_fi"] = df["name_clean"].str.contains(
    r"\bIMMERSION\b|\bFRENCH\b|\bFRANCAIS\b|\bBILINGUAL\b",
    na=False,
    regex=True
)

# board/authority looks French or Francophone
df["rule_board_french"] = df["board_clean"].str.contains(
    r"CONSEIL|CATHOLIQUE|CATHOLIC|CENTRE DE SERVICES|COMMISSION SCOLAIRE|FRANCOPHONE|FRANCO",
    na=False,
    regex=True
)

# base flag from dataset (0/1)
french_base = df["french_immersion"].fillna(0).astype(int)

# inferred french/french-immersion flag
df["fi_inferred"] = (
    french_base
    | df["rule_name_ecole"].astype(int)
    | df["rule_name_fi"].astype(int)
    | df["rule_board_french"].astype(int)
).astype(int)

# flag schools that look french/french-immersion but are not marked so in ODEF
df["fi_missing_flag"] = (
    (french_base == 0) & (df["fi_inferred"] == 1)
).astype(int)

# ----------------------------------------------------------------------------- #

# Convert ISCED columns to numeric (0 or 1)
isced_cols = ["ISCED010", "ISCED020", "ISCED1", "ISCED2", "ISCED3", "ISCED4Plus"]

# converts the column df[col] into numeric values so we can use later
for col in isced_cols:
    df[col] = pd.to_numeric(df[col], errors="coerce").fillna(0).astype(int)

# extract coordinates if geometry field looks like points in csv file
# example - "POINT(-34.123 56.456)"
def extract_coordinates(point):
    if not isinstance(point, str):
        return None, None

    # use regex to match both "POINT(" and "POINT ("
    match = re.search(r"POINT\s*\(\s*(-?\d+\.\d+)\s+(-?\d+\.\d+)\s*\)", point)
    if match:
        x, y = match.groups()
        return float(x), float(y)
    return None, None

# apply to data frame ls    
df[["xCoord", "yCoord"]] = pd.DataFrame(df["geometry"].apply(extract_coordinates).tolist(), index=df.index)

# function that checks to see if each school has a pair of coordinates
def has_coordinates(row):
    return int (pd.notnull(row['xCoord']) and pd.notnull(row['yCoord']))

# adds to dataframe
df["has_coords"] = df.apply(has_coordinates, axis=1)

# function that checks if each row has a street address
def is_valid_address(row):
    addr = str(row["streetAddress"]).upper()

    # if address contains any variant of PO Box, return 0
    if re.search(r"\b(P\.?O\.?|PO|BOX)\b", addr):
        return 0
    
   # invalid if just '..' or contains only dots
    if addr.strip(".") == "":
        return 0

    # invalid if the address is literally ".."
    if addr == "..":
        return 0
        
    # return 1 if not null
    return int(pd.notnull(row["streetAddress"]))

# adds to dataframe
df["valid_address"] = df.apply(is_valid_address, axis=1)

def get_isced_category(row):

    levels = {
        "ISCED010": 0,
        "ISCED020": 0,
        "ISCED1": 1,
        "ISCED2": 2,
        "ISCED3": 3,
        "ISCED4Plus": 4
    }

    offered_levels = [] # empty list

    # go through each ISCED column and its level number
    for col, level in levels.items():
        if row.get(col) == 1: # check if the value is 1 (it means school offers that level)
            offered_levels.append(level)

    if not offered_levels:
        return -1, -1

    lowest = min(offered_levels)
    highest = max(offered_levels)

    return lowest, highest

# apply to data frame 
df[["isced_min", "isced_max"]] = df.apply(
    lambda row: pd.Series(get_isced_category(row)), axis=1
)

# checks to see if a school has a valid isced level
def valid_icsed_levels(row):
    isced_min = int(row['isced_min'])
    isced_max = int(row['isced_max'])
    
    if isced_min == -1 and isced_max == -1: 
        return 0
     
    return 1

# apply to dataframe
df["valid_isced_level"] = df.apply(valid_icsed_levels, axis=1)
            
# build simplified table
df_out = pd.DataFrame({
    "id": df["unique_id"],
    "province": df["province_code"],
    "auth_name": df["authority_name"],
    "name": df["facility_name"],
    "address": df["streetAddress"],
    "locality": df["addressLocality"],
    "isced_min": df["isced_min"],
    "isced_max": df["isced_max"], 
    "french": df["french_immersion"].fillna(False).astype(bool),
    "x_coord": df["xCoord"],
    "y_coord": df["yCoord"],
    "has_coords": df["has_coords"],
    "valid_address": df["valid_address"],
    "valid_isced_level": df["valid_isced_level"],
    "fi_inferred": df["fi_inferred"],
    "fi_missing_flag": df["fi_missing_flag"],       
})

# connect to MariaDB inside Docker
engine = create_engine("mysql+pymysql://root:pwd@localhost:3306/template_db")

try:
    df_out.to_sql("schools", con=engine, if_exists="replace", index=False)
except OperationalError:
        print("Waiting for DB...")
        time.sleep(1)

print("Data successfully loaded into database")



