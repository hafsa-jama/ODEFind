package com.coral.odefind.odefind.records;


import com.coral.odefind.odefind.records.models.FlawCountDTO;
import com.coral.odefind.odefind.records.models.FacilityCountDTO;
import com.coral.odefind.odefind.records.models.Record;
import com.coral.odefind.odefind.records.models.RecordSummaryDTO;

import java.util.List;

public interface RecordService {
    
    public Iterable<RecordSummaryDTO> getAllRecords(String province,
            Boolean french, List<Integer> categories, Boolean hasCoords,
            Boolean validAddress, Boolean validIscedLevel, Boolean fiMissingFlag);
    public Record getRecordId(String id);   
    public Iterable<RecordSummaryDTO> searchRecords(String query);
    public List<FlawCountDTO> getFacilityFlawCounts();
    public List<FacilityCountDTO> getFacilityCounts(String provinceOne, String provinceTwo);
}
