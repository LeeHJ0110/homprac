package com.kh.prec01.Service;
import com.kh.prec01.dto.PokeRequestDto;
import com.kh.prec01.dto.PokeResponseDto;
import com.kh.prec01.entity.PokeEntity;
import com.kh.prec01.repository.PokeRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
@Slf4j
public class PokeService {

    private final PokeRepository pokeRepository;

    @Transactional
    public PokeResponseDto save(PokeRequestDto requestDto) {
        PokeEntity entity = requestDto.toEntity();
        pokeRepository.save(entity);
        return PokeResponseDto.from(entity);
    }

    public List<PokeResponseDto> findAll() {
        return pokeRepository.findAll()
                .stream().map(PokeResponseDto::from)
                .toList();
    }

    public PokeResponseDto findById(Long id) {
        return PokeResponseDto.from(pokeRepository.findById(id));
    }

    @Transactional
    public void deleteById(Long id) {
        PokeEntity entity = pokeRepository.findById(id);
        entity.delete();
    }

    @Transactional
    public PokeResponseDto updateNameTalent(Long id, PokeRequestDto requestDto) {
        PokeEntity entity = pokeRepository.findById(id);
        entity.change(requestDto.getName() , requestDto.getTelent());
        return PokeResponseDto.from(entity);
    }
}
