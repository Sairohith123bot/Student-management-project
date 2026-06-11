package com.sample.serviceimple;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sample.model.StudentEntity;
import com.sample.repository.StudentRepository;
import com.sample.service.StudentService;


@Service
public class StudentServiceImple implements StudentService{

	@Autowired
	StudentRepository rep;
	@Override
	public List<StudentEntity> getStudents() {

		List<StudentEntity> all = rep.findAll();
		return all;
	}
	
	@Override
	public StudentEntity getStudentByID(int id) {
		Optional<StudentEntity> data = rep.findById(id);

		if(data.isPresent()) {
			StudentEntity studententity = data.get();
			return studententity;
		}
		return null;
	}
	
	@Override
	public void delStudentById(int id) {
		rep.deleteById(id);
	}
	
	
	@Override
	public StudentEntity postStudentDetails(StudentEntity entity) {
		
		StudentEntity save = rep.save(entity);
		
		return save;
	}
	
	@Override
	public StudentEntity updateStudentDetailsById(int id, StudentEntity entity) {
		
		Optional<StudentEntity> student = rep.findById(id);
		
		if(student.isPresent()) {
			StudentEntity existing = student.get();
			
//			int studentId = entity.getId();
			String studentName = entity.getName();
			int studentMarks = entity.getMark();
			String studentAddress = entity.getAddress();
			int studentAge = entity.getAge();
			
			
//			existing.setId(studentId);
			existing.setName(studentName);
			existing.setMark(studentMarks);
			existing.setAddress(studentAddress);
			existing.setAge(studentAge);
			
			
			StudentEntity save = rep.save(existing);
			
			return save;
		}
		
		return null;
	}
	
	@Override
	public StudentEntity updateStudentAgeById(int id, StudentEntity entity) {
		
		Optional<StudentEntity> exists = rep.findById(id);
		
		if(exists.isPresent()) {
			StudentEntity studentEntity = exists.get();
			
			int studentAge = entity.getAge();
			
			studentEntity.setAge(studentAge);
			
			StudentEntity save = rep.save(studentEntity);
			
			return save;
		}
		
		return null;
	}
	

}
