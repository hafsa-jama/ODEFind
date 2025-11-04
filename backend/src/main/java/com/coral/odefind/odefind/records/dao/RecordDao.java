package com.coral.odefind.odefind.records.dao;

import com.coral.odefind.odefind.records.models.Record;
import org.springframework.data.repository.CrudRepository;

public interface RecordDao extends CrudRepository<Record, Integer> {

}
