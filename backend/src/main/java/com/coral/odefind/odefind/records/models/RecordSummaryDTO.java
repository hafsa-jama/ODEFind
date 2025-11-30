package com.coral.odefind.odefind.records.models;

public class RecordSummaryDTO {
    private final String id;
    private final int iscedMin;
    private final int iscedMax;
    private final Double xCoord;
    private final Double yCoord;
    private final String name;
    private final Boolean hasCoords;
    private final Boolean validAddress;
    private final Boolean validIscedLevel;
    private final Boolean fiMissingFlag;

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
