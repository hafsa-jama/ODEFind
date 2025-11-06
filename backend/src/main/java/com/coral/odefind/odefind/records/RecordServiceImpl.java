package com.coral.odefind.odefind.records;


import org.springframework.beans.factory.annotation.Autowired;

import com.coral.odefind.odefind.records.models.RecordSummary;
import com.coral.odefind.odefind.records.dao.RecordDao;
import com.coral.odefind.odefind.records.models.Record;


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
    public Record getRecordId(Integer id) {
        return recordDao.findById(id).get();
    }

    


}
