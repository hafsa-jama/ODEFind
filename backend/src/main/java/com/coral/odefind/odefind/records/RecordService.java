package com.coral.odefind.odefind.records;

import com.coral.odefind.odefind.records.models.RecordSummary;
import com.coral.odefind.odefind.records.models.CountDTO;
import com.coral.odefind.odefind.records.models.Record;

import java.util.List;

public interface RecordService {
    
    public Iterable<RecordSummary> getAllRecords(String province,
            Boolean french, List<Integer> categories, Boolean hasCoords,
            Boolean validAddress, Boolean validIscedLevel, Boolean fiMissingFlag);
    public Record getRecordId(String id);   
    public Iterable<RecordSummary> searchRecords(String query);
    public CountDTO getFacilityCounts(String province);
}
