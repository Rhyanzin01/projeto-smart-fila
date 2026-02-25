package com.senai.smartfila.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.senai.smartfila.entities.Aluno;


public interface AlunoRepository extends JpaRepository<Aluno, Long> {
}
