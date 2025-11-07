package com.coral.odefind.odefind.records.models;

public interface RecordSummary {

    String getId();
    String getCategory();
    // the getter name must be exactly getxCoord to match what's coming from the database
    String getxCoord();
    String getyCoord();
        
}
