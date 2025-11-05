package com.coral.odefind.odefind.records;

import org.springframework.beans.factory.annotation.Autowired;

import com.coral.odefind.odefind.records.models.RecordSummary;
import com.coral.odefind.odefind.records.dao.RecordDao;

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

}
