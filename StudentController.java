package com.sample.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sample.model.StudentEntity;
import com.sample.serviceimple.StudentServiceImple;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
@RequestMapping(value = "/students")
public class StudentController {
	
	@Autowired
	StudentServiceImple imple;
	
	
	@GetMapping
	public List<StudentEntity> getStudentsInfo(){
		
		List<StudentEntity> students = imple.getStudents();
		
		return students;
	}
	
	@GetMapping(value="/{stu_id}")
	public StudentEntity getStudentsByIdInfo(@PathVariable int stu_id){
		
		StudentEntity studentsbyid = imple.getStudentByID(stu_id);
		
		return studentsbyid;
	}
	
	@DeleteMapping(value="/{stu_id}")
	void delStudentsByIdInfo(@PathVariable int stu_id){
		
		imple.delStudentById(stu_id); 
		
	}
	
	@PostMapping
	private StudentEntity postStudentInfo(@RequestBody StudentEntity entity) {
		
		StudentEntity postStudentDetails = imple.postStudentDetails(entity);
		return postStudentDetails;
	}
	
	@PutMapping(value="/{stu_id}")
	public StudentEntity updateStudentsByIdInfo(@PathVariable int stu_id,@RequestBody StudentEntity entity){
		
		StudentEntity updateStudentDetailsById = imple.updateStudentDetailsById(stu_id,entity);
		
		return updateStudentDetailsById;
	}
	
	@PatchMapping(value="/{stu_id}")
	public StudentEntity updateStudentAgeInfoById(@PathVariable int stu_id,@RequestBody StudentEntity entity) {
		
		StudentEntity updateStudentAgeById = imple.updateStudentAgeById(stu_id, entity);
		
		return updateStudentAgeById;
		
	}

}
