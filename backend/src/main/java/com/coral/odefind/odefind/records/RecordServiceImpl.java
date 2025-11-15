package com.coral.odefind.odefind.records;

import java.util.Collections;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.coral.odefind.odefind.records.models.RecordSummary;
import com.coral.odefind.odefind.records.dao.RecordDao;
import com.coral.odefind.odefind.records.models.Record;

@Service
public class RecordServiceImpl implements RecordService {

    @Autowired
    private RecordDao recordDao;

    public void setNotesDao(RecordDao recordsDao) {
        this.recordDao = recordsDao;
    }

    @Override
    public Iterable<RecordSummary> getAllRecords(String province, 
            Boolean french, List<Integer> categories) {

        Integer minCat = null, maxCat = null;
        
        if (categories != null) {
            minCat = categories.isEmpty() ? null : Collections.min(categories);
            maxCat = categories.isEmpty() ? null : Collections.max(categories);
        }
        
        return this.recordDao.getAllRecords(province, french, minCat, maxCat);
    }

    @Override
    public Record getRecordId(String id) {
        return this.recordDao.findById(id).orElse(null);
    }

}
