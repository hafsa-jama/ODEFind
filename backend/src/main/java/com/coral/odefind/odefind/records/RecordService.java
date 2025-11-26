package com.coral.odefind.odefind.records;

import com.coral.odefind.odefind.records.models.RecordSummary;
import com.coral.odefind.odefind.records.models.FlawCountDTO;
import com.coral.odefind.odefind.records.models.FacilityCountDTO;
import com.coral.odefind.odefind.records.models.Record;

import java.util.List;

public interface RecordService {
    
    public Iterable<RecordSummary> getAllRecords(String province,
            Boolean french, List<Integer> categories, Boolean hasCoords,
            Boolean validAddress, Boolean validIscedLevel, Boolean fiMissingFlag);
    public Record getRecordId(String id);   
    public Iterable<RecordSummary> searchRecords(String query);
    public List<FlawCountDTO> getFacilityFlawCounts();
    public List<FacilityCountDTO> getFacilityCounts(String provinceOne, String provinceTwo);
}
