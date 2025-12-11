import React from 'react';
import { Box, Typography } from '@mui/material';
import backgroundImage from '../assets/images/about-us-bg.jpg'; // Imagen de fondo
import professionalImage from '../assets/images/professional.jpg'; // Imagen del profesional

const Profissionais = () => {
  return (
    <Box
      id="profissionais"
      sx={{
        position: 'relative',
        width: '100vw',
        minHeight: '80vh',
        margin: 0,
        padding: { xs: '2rem 1rem', md: '4rem' },
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        color: '#ffffff',
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: 'center',
        gap: { xs: '2rem', md: '4rem' },
      }}
    >
      {/* Contenedor principal */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'center', md: 'flex-start' },
          justifyContent: 'center',
          width: '100%',
          textAlign: { xs: 'center', md: 'left' },
        }}
      >
        {/* Columna izquierda: Texto */}
        <Box
          sx={{
            flex: 1,
            maxWidth: { xs: '90%', md: '600px' }, // Limitar el ancho en móvil
            margin: '0 auto', // Centrado horizontal en móvil
          }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              fontFamily: "'Poppins', sans-serif",
              marginBottom: '1rem',
              fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' },
              textAlign: 'center',
              position: 'relative', // Necesario para aplicar el efecto
              '&:hover::after': {
                content: '""',
                position: 'absolute',
                bottom: '-4px',
                left: 0,
                width: '100%',
                height: '2px',
                backgroundColor: '#ffffff',
                transition: 'width 0.3s ease-in-out',
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                bottom: '-4px',
                left: 0,
                width: '0',
                height: '2px',
                backgroundColor: '#ffffff',
                transition: 'width 0.3s ease-in-out',
              },
            }}
          >
            Profissionais altamente qualificados
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: '0.9rem', sm: '1rem', md: '1.2rem' },
              lineHeight: '1.6',
              marginBottom: '2rem',
              fontFamily: "'Poppins', sans-serif",
              textAlign: 'center',
            }}
          >
            Psicoterapeutas baseados em evidências.
            <br />
            Docentes 100% mestres ou doutores.
            <br />
            Soluções baseadas nas melhores práticas científicas e éticas.
          </Typography>
        </Box>

        {/* Columna derecha: Imagen */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <a
            href="https://www.linkedin.com/in/professional"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'block', textDecoration: 'none' }}
          >
            <Box
              component="img"
              src={professionalImage}
              alt="Imagem do Profissional"
              sx={{
                width: { xs: '200px', sm: '250px', md: '300px' },
                height: { xs: '200px', sm: '250px', md: '300px' },
                borderRadius: '8px',
                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)',
                objectFit: 'cover',
                transition: 'transform 0.3s ease, filter 0.3s ease',
                '&:hover': {
                  transform: 'scale(1.05)',
                  filter: 'brightness(1.1)',
                },
              }}
            />
          </a>
          {/* Firma y descripción debajo de la foto */}
          <Typography
            sx={{
              fontFamily: "'Sacramento', cursive",
              fontSize: { xs: '1rem', sm: '1.4rem', md: '1.6rem' }, // Aumentado
              marginTop: '1rem',
              color: '#ffffff',
            }}
          >
            Cristiano Pereira de Oliveira
          </Typography>
          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: { xs: '0.5rem', sm: '0.7rem', md: '0.8rem' }, // Detalles más pequeños
              textAlign: 'center',
              marginTop: '0.5rem',
              lineHeight: '1.4',
            }}
          >
            CRP 07/ 20.477
            <br />
            Especialista em Psico-Oncologia e Psicoterapia Cognitivo Comportamental
            <br />
            Especialista em Psicologia Hospitalar e Psicologia Clínica pelo CFP
            <br />
            Mestre em Psicologia Clínica pela PUCRS
            <br />
            Diretor do Instituto de Capacitação e Atendimento em Psicoterapia iCAP
            <br />
            Docente do Curso de Psicologia da Atitus Educação - Porto Alegre
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default Profissionais;