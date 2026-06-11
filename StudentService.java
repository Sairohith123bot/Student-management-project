package com.sample.service;

import java.util.List;

import com.sample.model.StudentEntity;

public interface StudentService {

	List<StudentEntity> getStudents(); // GET
	
	StudentEntity getStudentByID(int id); // GET (by id)
	
	void delStudentById(int id); // DELETE 
	
	StudentEntity postStudentDetails(StudentEntity entity); // POST
	
	StudentEntity updateStudentDetailsById(int id, StudentEntity entity); // PUT
	
	StudentEntity updateStudentAgeById(int id, StudentEntity entity); // PATCH
}
