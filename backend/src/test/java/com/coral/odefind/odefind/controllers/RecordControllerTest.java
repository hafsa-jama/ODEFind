package com.coral.odefind.odefind.controllers;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;

import com.coral.odefind.odefind.records.RecordService;
import com.coral.odefind.odefind.records.models.Record;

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

    

}
