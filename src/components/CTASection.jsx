import React from 'react';
import { Box, Typography, Button, Grid } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import GroupsIcon from '@mui/icons-material/Groups';
import StarIcon from '@mui/icons-material/Star';
import { useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/images/about-us-bg.jpg';

const CTASection = () => {
  const navigate = useNavigate();

  return (
    <Box
      id="cta-section"
      component="section"
      sx={{
        width: '100vw',
        maxWidth: '100%',
        minHeight: '100vh',
        padding: { xs: '2rem 1rem', md: '4rem 2rem' },
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#ffffff',
        textAlign: 'center',
        gap: '3rem',
      }}
    >
      {/* Título principal */}
      <Typography
        variant="h4"
        sx={{
          fontWeight: 'bold',
          fontFamily: "'Poppins', sans-serif",
          fontSize: { xs: '1.8rem', sm: '2rem', md: '2.5rem' },
          marginBottom: '2rem',
          lineHeight: { xs: '2.2rem', md: '2.8rem' }, // Mejor ajuste de altura
        }}
      >
        POR QUE INVESTIR EM SUA CARREIRA COM O ICAP?
      </Typography>

      {/* Benefícios principais */}
      <Grid
        container
        spacing={4}
        sx={{
          maxWidth: '1200px',
          margin: '0 auto',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {/* Crescimento Pessoal e Profissional */}
        <Grid item xs={12} sm={6} md={4}>
          <Box
            sx={{
              textAlign: 'center',
              maxWidth: '90%',
              margin: '0 auto',
              gap: '0.5rem',
              padding: { xs: '0 1rem', sm: '0' },
            }}
          >
            <StarIcon sx={{ fontSize: { xs: '2rem', md: '3rem' }, marginBottom: '1rem' }} />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 'bold',
                fontFamily: "'Poppins', sans-serif",
                fontSize: { xs: '1rem', md: '1.2rem' },
                lineHeight: '1.4',
                marginBottom: '0.5rem',
              }}
            >
              Crescimento Pessoal e Profissional
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: '0.9rem', md: '1rem' },
                lineHeight: '1.6',
              }}
            >
              Ferramentas para se destacar no mercado.
            </Typography>
          </Box>
        </Grid>

        {/* Educação de Qualidade */}
        <Grid item xs={12} sm={6} md={4}>
          <Box
            sx={{
              textAlign: 'center',
              maxWidth: '90%',
              margin: '0 auto',
              gap: '0.5rem',
              padding: { xs: '0 1rem', sm: '0' },
            }}
          >
            <TrendingUpIcon sx={{ fontSize: { xs: '2rem', md: '3rem' }, marginBottom: '1rem' }} />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 'bold',
                fontFamily: "'Poppins', sans-serif",
                fontSize: { xs: '1rem', md: '1.2rem' },
                lineHeight: '1.4',
                marginBottom: '0.5rem',
              }}
            >
              Educação de Qualidade
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: '0.9rem', md: '1rem' },
                lineHeight: '1.6',
              }}
            >
              Conteúdo atualizado com as tendências mais recentes.
            </Typography>
          </Box>
        </Grid>

        {/* Rede de Contatos */}
        <Grid item xs={12} sm={6} md={4}>
          <Box
            sx={{
              textAlign: 'center',
              maxWidth: '90%',
              margin: '0 auto',
              gap: '0.5rem',
              padding: { xs: '0 1rem', sm: '0' },
            }}
          >
            <GroupsIcon sx={{ fontSize: { xs: '2rem', md: '3rem' }, marginBottom: '1rem' }} />
            <Typography
              variant="h6"
              sx={{
                fontWeight: 'bold',
                fontFamily: "'Poppins', sans-serif",
                fontSize: { xs: '1rem', md: '1.2rem' },
                lineHeight: '1.4',
                marginBottom: '0.5rem',
              }}
            >
              Rede de Contatos
            </Typography>
            <Typography
              sx={{
                fontSize: { xs: '0.9rem', md: '1rem' },
                lineHeight: '1.6',
              }}
            >
              Conexão com professores e colegas altamente qualificados.
            </Typography>
          </Box>
        </Grid>
      </Grid>

      <Button
        variant="contained"
        onClick={() => navigate('/workshops')}
        sx={{
          marginTop: '2rem',
          fontWeight: 'bold',
          backgroundColor: '#000000',
          color: '#ffffff',
          padding: '1rem 2.5rem',
          borderRadius: '25px',
          fontFamily: "'Poppins', sans-serif",
          fontSize: { xs: '1.1rem', md: '1.3rem' },
          boxShadow: '0 4px 10px rgba(0, 0, 0, 0.3)',
          textTransform: 'uppercase',
          '&:hover': {
            backgroundColor: '#111111',
          },
        }}
      >
        Garanta sua vaga hoje
      </Button>
    </Box>
  );
};

export default CTASection;
