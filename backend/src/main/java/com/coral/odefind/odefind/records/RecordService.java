package com.coral.odefind.odefind.records;

import com.coral.odefind.odefind.records.models.RecordSummary;

import java.util.List;

import com.coral.odefind.odefind.records.models.Record;

public interface RecordService {
    
    public Iterable<RecordSummary> getAllRecords(String province,
            Boolean french, List<Integer> categories, Boolean hasCoords,
            Boolean validAddress, Boolean validIscedLevel, Boolean fiMissingFlag);
    public Record getRecordId(String id);   
    public Iterable<RecordSummary> searchRecords(String query);
}
