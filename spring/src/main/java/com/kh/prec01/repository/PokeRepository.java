package com.kh.prec01.repository;


import com.kh.prec01.entity.PokeEntity;
import jakarta.persistence.EntityManager;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
@RequiredArgsConstructor
public class PokeRepository {

    private final EntityManager em;

    public void save(PokeEntity entity) {
        em.persist(entity);
    }

    public List<PokeEntity> findAll() {
        String jpql = """
            select b from PokeEntity b where b.delYn = 'N' order by b.id desc
        """;
        return em.createQuery(jpql , PokeEntity.class).getResultList();
    }

    public PokeEntity findById(Long id) {
        String jpql = """
            select b from PokeEntity b where b.id = :id and b.delYn = 'N'
        """;
        return em.createQuery(jpql, PokeEntity.class)
                .setParameter("id" , id)
                .getSingleResult();
    }
}
