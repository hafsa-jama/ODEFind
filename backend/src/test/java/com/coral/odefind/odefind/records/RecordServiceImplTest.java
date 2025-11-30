package com.coral.odefind.odefind.records;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.Optional;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import com.coral.odefind.odefind.exceptions.RecordNotFoundException;
import com.coral.odefind.odefind.records.dao.RecordDao;
import com.coral.odefind.odefind.records.models.Record;

import java.util.List;
import static org.junit.jupiter.api.Assertions.fail;
import com.coral.odefind.odefind.records.models.RecordSummaryDTO;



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

    // null ID should return null
    @Test
    void testGetRecordIdReturnsNullWhenNotFound() {
        when(recordDao.findById("999")).thenReturn(Optional.empty());

        assertThrows(RecordNotFoundException.class, () -> {
            recordService.getRecordId("999");
        });

        verify(recordDao, times(1)).findById("999");
    }


    // simulates database failure 
    @Test
    void testGetRecordIdDatabaseError() {
        when(recordDao.findById("1")).thenThrow(new RuntimeException("DB error"));

        try {
            recordService.getRecordId("1");
            fail("Exception expected");
        } catch (RuntimeException e) {
            assertEquals("DB error", e.getMessage());
        }

        verify(recordDao).findById("1");
    }

    // searchRecords() with empty query still calls DAO
    @Test
    void testSearchRecordsEmptyQuery() {
        when(recordDao.searchRecords("")).thenReturn(List.of());

        Iterable<RecordSummaryDTO> result = recordService.searchRecords("");

        assertNotNull(result);
        verify(recordDao).searchRecords("");
    }

    // getAllRecords() should correctly map category list → individual params
    @Test
    void testGetAllRecordsWithCategories() {

        List<Integer> categories = List.of(1, 2, 3);

        recordService.getAllRecords("ON", true, categories, true, true, true, false);

        verify(recordDao, times(1)).getAllRecords(
                "ON", true,
                1, 2, 3, // first three categories
                null, null, // remaining two become null
                true, true, true, false
        );
    }


    @Test
    void testGetAllRecordsNullCategories() {
        recordService.getAllRecords("ON", false, null, null, null, null, null);

        verify(recordDao).getAllRecords(
                        "ON", false,
                        null, null, null, null, null,
                        null, null, null, null
        );
    }




}
