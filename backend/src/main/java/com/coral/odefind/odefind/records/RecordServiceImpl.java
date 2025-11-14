package com.coral.odefind.odefind.records;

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
    public Iterable<RecordSummary> getAllRecords() {
        return recordDao.getAllRecords();
    }

    @Override
    public Record getRecordId(String id) {
        return recordDao.findById(id).orElse(null);
    }

    @Override
    public Iterable<RecordSummary> getFilteredRecords(String province, 
            Boolean french, Integer category) {
        return recordDao.getFilteredRecords(province, french, category);
    }

}
