package com.coral.odefind.odefind.records.models;


public class RecordSummaryTest implements RecordSummary {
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

    public RecordSummaryTest (String id, int iscedMin, int iscedMax,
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

    @Override
    public String getId() {
        return id;
    }

    @Override
    public int getIscedMin() {
        return iscedMin;
    }

    @Override
    public int getIscedMax() {
        return iscedMax;
    }

    @Override
    public Double getxCoord() {
        return xCoord;
    }
    
    @Override
    public Double getyCoord() {
        return yCoord;
    }

    @Override
    public String getName() {
        return name;
    }

    @Override
    public Boolean getHasCoords() {
        return hasCoords;
    }

    @Override
    public Boolean getValidAddress() {
        return validAddress;
    }

    @Override
    public Boolean getValidIscedLevel() {
        return validIscedLevel;
    }

    @Override
    public Boolean getFiMissingFlag() {
        return fiMissingFlag;
    }
}

