package com.coral.odefind.odefind.records;

import com.coral.odefind.odefind.records.models.RecordSummary;
import com.coral.odefind.odefind.records.models.Record;

public interface RecordService {
    
    public Iterable<RecordSummary> getAllRecords();
    public Record getRecordId(String id); 
    public Iterable<RecordSummary> searchRecords(String query);  

}
