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

# map the ISCED levels to human readable names
isced_map = {
    0: "Early Childhood Education",
    1: "Elementary School",
    2: "Middle school",
    3: "High school",
    4: "Post-Secondary (College Prep or Vocational)"
}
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
        return None

    # convert level number into a readable name 
    lowest = min(offered_levels)
    highest = max(offered_levels)

    if lowest == highest:
        return [isced_map[lowest]]  # only one level

    # return lowest and highest 
    return [isced_map[lowest], isced_map[highest]]

# apply to data frame 
df["category"] = df.apply(get_isced_category, axis=1)
            
# build simplified table
df_out = pd.DataFrame({
    "id": df["unique_id"],
    "province": df["province_code"],
    "auth_name": df["authority_name"],
    "name": df["facility_name"],
    "address": df["streetAddress"],
    "locality": df["addressLocality"],
    "category": df["category"],  
    "french": df["french_immersion"].fillna(False).astype(bool),
    "x_coord": df["xCoord"],
    "y_coord": df["yCoord"]
})

# connect to database 
# conn = sqlite3.connect("my_database.db")
# df_out.to_sql("my_table", conn, if_exists="replace", index=False)
# close database connection
#conn.close()

# join its elements into a single string like (Elementary School - High school)
df_out["category"] = df_out["category"].apply(lambda x: " - ".join(x) if isinstance(x, list) else x)

# connect to MariaDB inside Docker
engine = create_engine("mysql+pymysql://root:pwd@localhost:3306/template_db")

try:
    df_out.to_sql("schools", con=engine, if_exists="replace", index=False)
except OperationalError:
        print("Waiting for DB...")
        time.sleep(1)

print("Data successfully loaded into database")




