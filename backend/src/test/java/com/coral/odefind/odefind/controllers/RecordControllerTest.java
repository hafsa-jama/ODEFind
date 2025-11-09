package com.coral.odefind.odefind.controllers;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;

import java.util.List;

import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;

import com.coral.odefind.odefind.records.RecordService;
import com.coral.odefind.odefind.records.models.Record;
import com.coral.odefind.odefind.records.models.RecordSummary;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@WebMvcTest(RecordController.class)
class RecordControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private RecordService recordService;

    // This class is needed for unit test involving RecordSummary since it is only an Interface
    // and therefore can't be mocked on its own
    private static class RecordSummaryTest implements RecordSummary {
    
        private final String id;
        private final String category;
        private final Double xCoord;
        private final Double yCoord;

        RecordSummaryTest (String id, String category, Double xCoord, Double yCoord) {
            this.id = id;
            this.category = category;
            this.xCoord = xCoord;
            this.yCoord = yCoord;
        }

        @Override
        public String getId() {
            return id;
        }

        @Override
        public String getCategory() {
            return category;
        }

        @Override
        public Double getxCoord() {
            return xCoord;
        }
        
        @Override
        public Double getyCoord() {
            return yCoord;
        }
    }

    @Test
    //Returns record by Id
    void returnRecordId() throws Exception {
        //Set up a mock response
        Record mockRecord = new Record("1","ON","Ontario Board","Maple School","245 York St",
                        "Toronto",false,"School",24.67,87.05);
        when(recordService.getRecordId("1")).thenReturn(mockRecord);

        //API call
        mockMvc.perform(get("/records/get/1")
                .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"))
                .andExpect(jsonPath("$.province").value("ON"))
                .andExpect(jsonPath("$.authName").value("Ontario Board"))
                .andExpect(jsonPath("$.name").value("Maple School"))
                .andExpect(jsonPath("$.address").value("245 York St"))
                .andExpect(jsonPath("$.locality").value("Toronto"))
                .andExpect(jsonPath("$.french").value(false))
                .andExpect(jsonPath("$.category").value("School"))
                .andExpect(jsonPath("$.xcoord").value(24.67))
                .andExpect(jsonPath("$.ycoord").value(87.05));
                

        verify(recordService).getRecordId("1");
    }

    @Test
    //test returns 404 when the record ID does not exist 
    void recordNotFound() throws Exception {
        when(recordService.getRecordId("56ib")).thenReturn(null);

        mockMvc.perform(get("/records/get/56ib")
                 .contentType(MediaType.APPLICATION_JSON))
                .andExpect(status().isNotFound());
    }
        
    

    @Test
    // test for a list with one RecordSummary
    void getAllRecordsListReturn() throws Exception {
        
        RecordSummary record = new RecordSummaryTest("12b", "Upper secondary education", 
                    23.25, 43.54);

        when(recordService.getAllRecords()).thenReturn(List.of(record));

        mockMvc.perform(get("/records/all"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value("12b"))
                .andExpect(jsonPath("$[0].category").value("Upper secondary education"))
                .andExpect(jsonPath("$[0].xCoord").value(23.25))
                .andExpect(jsonPath("$[0].yCoord").value(43.54));

    }

    @Test
    // test for an empty list
    void getAllRecordsEmptyReturn() throws Exception {

        when(recordService.getAllRecords()).thenReturn(List.of());

        mockMvc.perform(get("/records/all"))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$").isEmpty());


    }


}


