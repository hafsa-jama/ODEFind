package com.coral.odefind.odefind.records.models;

public interface RecordSummary {

    String getId();
    int getIscedMin();
    int getIscedMax();
    // the getter name must be exactly getxCoord to match what's coming from the database
    Double getxCoord();
    Double getyCoord();
    String getName();
    Boolean getHasCoords();
    Boolean getValidAddress();
    Boolean getValidIscedLevel();
    Boolean getFiMissingFlag();
}
