import { useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';

const Capacitation = () => {
  const [formVisible, setFormVisible] = useState(false);

  const toggleForm = () => {
    setFormVisible(!formVisible);
  };

  return (
    <Box
      id="capacitation"
      component="section"
      sx={{
        width: '100vw',
        maxWidth: '100%',
        minHeight: '100vh',
        margin: 0,
        padding: 0,
        backgroundColor: '#000000',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        color: '#ffffff',
        textAlign: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Contenido Principal */}
      <Box
        sx={{
          maxWidth: '1200px',
          width: '100%',
          padding: '4rem 2rem',
        }}
      >
        {/* Diferenciales de los Cursos */}
        <Box sx={{ marginTop: '4rem', textAlign: 'center' }}>
          <SchoolIcon sx={{ fontSize: '4rem', color: '#ffffff', marginBottom: '1rem' }} />
          <Typography
            variant="h5"
            sx={{
              fontWeight: 'bold',
              marginBottom: '1rem',
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            Diferenciais dos Cursos
          </Typography>
          <Typography sx={{ fontSize: '1rem', lineHeight: '1.6' }}>
            • Corpo docente especializado.
            <br />
            • Uso de plataformas digitais interativas.
            <br />
            • Abordagem prática e teórica balanceada.
          </Typography>
        </Box>

        {/* Botón para Mostrar Formulario */}
        <Box sx={{ marginTop: '4rem', textAlign: 'center' }}>
          <Button
            variant="contained"
            sx={{
              backgroundColor: '#ffffff',
              color: '#000000',
              fontWeight: 'bold',
              textTransform: 'none',
              padding: '1rem 3rem',
              borderRadius: '25px',
              fontFamily: "'Poppins', sans-serif",
              '&:hover': {
                backgroundColor: '#f0f0f0',
              },
            }}
            onClick={toggleForm}
          >
            {formVisible ? 'Fechar Formulário' : 'Formulário de Inscrição'}
          </Button>
        </Box>

        {/* Formulario de Google */}
        {formVisible && (
          <Box
            sx={{
              marginTop: '2rem',
              padding: '1rem',
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              maxWidth: '800px',
              margin: '0 auto',
              boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
            }}
          >
            <iframe
              src="https://forms.gle/ur2JAeRKbuyCgH93A"
              width="100%"
              height="600"
              frameBorder="0"
              marginHeight="0"
              marginWidth="0"
              title="Google Form"
              style={{ border: 'none' }}
            >
              Carregando…
            </iframe>
          </Box>
        )}
      </Box>
    </Box>
  );
};

export default Capacitation;