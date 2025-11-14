package com.coral.odefind.odefind.records;

import com.coral.odefind.odefind.records.models.RecordSummary;
import com.coral.odefind.odefind.records.models.Record;

public interface RecordService {
    
    public Iterable<RecordSummary> getAllRecords(String province, 
            Boolean french, Integer category);
    public Record getRecordId(String id);   

}
