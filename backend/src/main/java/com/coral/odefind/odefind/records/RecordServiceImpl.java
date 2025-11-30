package com.coral.odefind.odefind.records;

import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.StreamSupport;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.coral.odefind.odefind.records.models.RecordSummary;
import com.coral.odefind.odefind.records.dao.RecordDao;
import com.coral.odefind.odefind.records.models.FlawCountDTO;
import com.coral.odefind.odefind.records.models.FacilityCountDTO;
import com.coral.odefind.odefind.records.models.Record;
import com.coral.odefind.odefind.exceptions.RecordNotFoundException;
import com.coral.odefind.odefind.records.models.RecordSummaryDTO;

@Service
public class RecordServiceImpl implements RecordService {

    @Autowired
    private RecordDao recordDao;

    public void setRecordDao(RecordDao recordsDao) {
        this.recordDao = recordsDao;
    }

    @Override
    public Iterable<RecordSummaryDTO> getAllRecords(String province, 
            Boolean french, List<Integer> categories, Boolean hasCoords,
            Boolean validAddress, Boolean validIscedLevel, Boolean fiMissingFlag) {

        Integer catOne = null, catTwo = null, catThree = null, catFour = null, catFive = null;
        
        // since JPQL doesn't allow use of full SQL features and it doesn't appear
        // results can be looped through, break the categories into 5 variables
        if (categories != null) {
            catOne = categories.size() > 0 ? categories.get(0) : null;
            catTwo = categories.size() > 1 ? categories.get(1) : null;
            catThree = categories.size() > 2 ? categories.get(2) : null;
            catFour = categories.size() > 3 ? categories.get(3) : null;
            catFive = categories.size() > 4 ? categories.get(4) : null;
        }
        
        Iterable<RecordSummary> results = recordDao.getAllRecords(
                province, french, catOne, catTwo, catThree, catFour, catFive,
                hasCoords, validAddress, validIscedLevel, fiMissingFlag
        );

        List<RecordSummaryDTO> dtoList =
                 StreamSupport.stream(results.spliterator(), false)
                 .map(r -> new RecordSummaryDTO(
                 r.getId(),
                 r.getIscedMin(),
                 r.getIscedMax(),
                 r.getxCoord(),
                 r.getyCoord(),
                 r.getName(),
                 r.getHasCoords(),
                 r.getValidAddress(),
                 r.getValidIscedLevel(),
                 r.getFiMissingFlag()
            ))
                .collect(Collectors.toList());

        return dtoList;
    }

    @Override
    public Record getRecordId(String id) {
        return this.recordDao.findById(id)
        .orElseThrow(() -> new RecordNotFoundException("Record not found: " + id));
    }

    @Override
    public Iterable<RecordSummaryDTO> searchRecords(String query) {
        Iterable<RecordSummary> results = recordDao.searchRecords(query);

        List<RecordSummaryDTO> dtoList =
                StreamSupport.stream(results.spliterator(), false)
                .map(r -> new RecordSummaryDTO(
                r.getId(),
                r.getIscedMin(),
                r.getIscedMax(),
                r.getxCoord(),
                r.getyCoord(),
                r.getName(),
                r.getHasCoords(),
                r.getValidAddress(),
                r.getValidIscedLevel(),
                r.getFiMissingFlag()
            ))
                .collect(Collectors.toList());

        return dtoList;
    }

    @Override
    public List<FlawCountDTO> getFacilityFlawCounts() {
        return recordDao.getFacilityFlawCounts();
    }

    @Override
    public List<FacilityCountDTO> getFacilityCounts(String provinceOne, String provinceTwo) {
        return recordDao.getFacilityCounts(provinceOne, provinceTwo);
    }

}
