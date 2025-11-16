package com.coral.odefind.odefind.records;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import com.coral.odefind.odefind.records.dao.RecordDao;
import com.coral.odefind.odefind.records.models.Record;


public class RecordServiceImplTest {

    @Mock
    private RecordDao recordDao;

    @InjectMocks
    private RecordServiceImpl recordService;

    @BeforeEach
    public void setUp() {
        MockitoAnnotations.openMocks(this);  // newer version
        recordService = new RecordServiceImpl();
        recordService.setRecordDao(recordDao);
    }

    @Test
    public void testGetRecordId() {
        Record expectedRecord = new Record();

        when(recordDao.findById("1")).thenReturn(Optional.of(expectedRecord));

        Record result = recordService.getRecordId("1");

        assertNotNull(result);
        assertEquals(expectedRecord, result);
        verify(recordDao, times(1)).findById("1");
    }

}
