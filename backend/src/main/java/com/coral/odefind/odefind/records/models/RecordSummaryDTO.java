package com.coral.odefind.odefind.records.models;

public class RecordSummaryDTO {
    String id;
    int iscedMin;
    int iscedMax;
    Double xCoord;
    Double yCoord;
    String name;
    Boolean hasCoords;
    Boolean validAddress;
    Boolean validIscedLevel;
    Boolean fiMissingFlag;

    public RecordSummaryDTO (String id, int iscedMin, int iscedMax,
                    Double xCoord, Double yCoord, String name,
                    Boolean hasCoords, Boolean validAddress,
                    Boolean validIscedLevel, Boolean fiMissingFlag) {
        this.id = id;
        this.iscedMin = iscedMin;
        this.iscedMax = iscedMax;
        this.xCoord = xCoord;
        this.yCoord = yCoord;
        this.name = name;
        this.hasCoords = hasCoords;
        this.validAddress = validAddress;
        this.validIscedLevel = validIscedLevel;
        this.fiMissingFlag = fiMissingFlag;
    }

    
    public String getId() {
        return id;
    }

    
    public int getIscedMin() {
        return iscedMin;
    }

    
    public int getIscedMax() {
        return iscedMax;
    }

    
    public Double getxCoord() {
        return xCoord;
    }
    
    
    public Double getyCoord() {
        return yCoord;
    }

    
    public String getName() {
        return name;
    }

    
    public Boolean getHasCoords() {
        return hasCoords;
    }

    
    public Boolean getValidAddress() {
        return validAddress;
    }

    
    public Boolean getValidIscedLevel() {
        return validIscedLevel;
    }

    
    public Boolean getFiMissingFlag() {
        return fiMissingFlag;
    }
}
