/* eslint-disable react/prop-types */
import { useEffect } from 'react';
import { Box, Typography, Grid, Button } from '@mui/material';

const SectionTitle = ({ children }) => (
  <Typography
    variant="h6"
    sx={{
      fontFamily: "'Poppins', sans-serif",
      fontWeight: 600,
      marginTop: '16px',
      marginBottom: '8px',
    }}
  >
    {children}
  </Typography>
);

const Mentoria = () => {
  // Garante que, ao entrar na página de mentorias, o topo seja exibido.
  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    scrollToTop();
    const timer = setTimeout(scrollToTop, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        paddingTop: '120px',
        paddingBottom: '40px',
        paddingX: { xs: '16px', md: '32px' },
        background:
          'linear-gradient(135deg, rgba(0, 0, 0, 0.9), rgba(10, 25, 41, 0.95))',
        color: '#fff',
      }}
    >
      <Box
        sx={{
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            marginBottom: '8px',
            textAlign: 'center',
          }}
        >
          🧠 Mentoria & Supervisão Clínica ICAP
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            fontFamily: "'Poppins', sans-serif",
            opacity: 0.85,
            textAlign: 'center',
            marginBottom: '32px',
          }}
        >
          Desenvolvimento clínico profundo, técnico e humano — em grupos reduzidos de até 6 pessoas.
        </Typography>

        <Box
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            borderRadius: '16px',
            padding: { xs: '20px', md: '28px' },
            border: '1px solid rgba(255, 255, 255, 0.08)',
            marginBottom: '24px',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Typography
            variant="body1"
            sx={{
              fontFamily: "'Poppins', sans-serif",
              opacity: 0.9,
              marginBottom: '16px',
              lineHeight: 1.8,
            }}
          >
            A <strong>Mentoria & Supervisão Clínica ICAP</strong> é um espaço contínuo de formação e aperfeiçoamento para psicólogos, médicos, psiquiatras, residentes e estudantes de psicologia que desejam aprofundar sua prática, desenvolver raciocínio clínico sólido e atuar com segurança, ética e base científica.
          </Typography>
          <Typography
            variant="body1"
            sx={{
              fontFamily: "'Poppins', sans-serif",
              opacity: 0.9,
              lineHeight: 1.8,
            }}
          >
            Com encontros <strong>quinzenais, sempre às sextas-feiras às 19h, realizados ao vivo pelo Zoom</strong>, a mentoria oferece um ambiente estruturado, acolhedor e tecnicamente rigoroso para discutir casos reais, explorar intervenções terapêuticas baseadas em evidências e fortalecer a identidade profissional de cada participante.
          </Typography>
        </Box>

        <SectionTitle>🌿 Por que participar da Mentoria Clínica ICAP?</SectionTitle>
        <Grid container spacing={3} sx={{ marginBottom: '24px' }}>
          {[
            {
              title: 'Grupos reduzidos (máx. 6 pessoas)',
              description: 'Isso garante profundidade, escuta verdadeira e tempo de qualidade para cada membro apresentar seus casos, dúvidas e necessidades clínicas.',
            },
            {
              title: 'Supervisão aplicada a casos reais',
              description: 'Os participantes podem trazer casos do consultório, discutir manejos complexos e receber devolutivas técnicas fundamentadas.',
            },
            {
              title: 'Integração de modelos contemporâneos',
              description: 'Trabalhamos intervenções da Terapia Cognitivo-Comportamental (TCC).',
            },
            {
              title: 'Desenvolvimento do raciocínio clínico',
              description: 'A mentoria aprofunda formulação de caso, análise funcional, manejo emocional, estratégias de intervenção, construção de vínculo terapêutico e tomada de decisão ética.',
            },
            {
              title: 'Ambiente seguro, acolhedor e profissional',
              description: 'A supervisão ocorre em um espaço respeitoso, ético e colaborativo, com foco no crescimento profissional e no cuidado com o terapeuta.',
            },
          ].map((item, idx) => (
            <Grid item xs={12} sm={6} key={idx}>
              <Box
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '10px',
                  padding: '16px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 600,
                    marginBottom: '8px',
                    color: '#f5b942',
                  }}
                >
                  ✔ {item.title}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    opacity: 0.9,
                    fontSize: '0.95rem',
                    lineHeight: 1.6,
                  }}
                >
                  {item.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <SectionTitle>🧩 O que você vai desenvolver na prática</SectionTitle>
        <Box
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '10px',
            padding: '16px',
            marginBottom: '24px',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Box
            component="ul"
            sx={{
              paddingLeft: '20px',
              margin: 0,
              fontFamily: "'Poppins', sans-serif",
              opacity: 0.9,
              lineHeight: 2,
            }}
          >
            <li>Formulação de caso atualizada e aprofundada</li>
            <li>Manejo clínico em situações complexas</li>
            <li>Direcionamento terapêutico baseado em evidências</li>
            <li>Estratégias de intervenção TCC</li>
            <li>Leitura crítica de modelos e escolhas clínicas</li>
            <li>Construção e fortalecimento da identidade profissional</li>
            <li>Segurança técnica para conduzir processos terapêuticos</li>
            <li>Discussão ética e prevenção de riscos clínicos</li>
          </Box>
        </Box>

        <SectionTitle>🗓 Como funciona na prática</SectionTitle>
        <Box
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '10px',
            padding: '16px',
            marginBottom: '24px',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Box
            component="ul"
            sx={{
              paddingLeft: '20px',
              margin: 0,
              fontFamily: "'Poppins', sans-serif",
              opacity: 0.9,
              lineHeight: 2,
            }}
          >
            <li><strong>Encontros quinzenais</strong></li>
            <li><strong>Sextas-feiras, 19h</strong></li>
            <li><strong>Ao vivo pelo Zoom</strong></li>
            <li>Grupos reduzidos com até <strong>6 participantes</strong></li>
            <li>Material complementar e referências científicas</li>
            <li>Possibilidade de apresentar casos para supervisão</li>
            <li>Ambiente ético e confidencial, seguindo diretrizes profissionais</li>
          </Box>
          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              marginTop: '16px',
              color: '#f5b942',
            }}
          >
            Início da próxima turma: sexta, 06/02/2026.
          </Typography>
        </Box>

        <SectionTitle>🗓 Calendário 2026 — Encontros Quinzenais</SectionTitle>
        <Box
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '10px',
            padding: '16px',
            marginBottom: '24px',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              opacity: 0.9,
              marginBottom: '16px',
              fontSize: '0.95rem',
            }}
          >
            <strong>Sextas • Quinzenal • 19h • Zoom</strong>
            <br />
            Total: <strong>22 encontros</strong> em 2026 (todos sem feriados)
          </Typography>
          <Grid container spacing={2}>
            {[
              { mes: 'Fevereiro', datas: ['06/02', '20/02'], ajuste: false },
              { mes: 'Março', datas: ['06/03', '20/03'], ajuste: false },
              { mes: 'Abril', datas: ['10/04', '24/04'], ajuste: true, nota: 'Ajustado — removido feriado 03/04' },
              { mes: 'Maio', datas: ['08/05', '22/05'], ajuste: true, nota: 'Ajustado — removido 01/05' },
              { mes: 'Junho', datas: ['05/06', '19/06'], ajuste: false },
              { mes: 'Julho', datas: ['03/07', '17/07'], ajuste: false },
              { mes: 'Agosto', datas: ['07/08', '21/08'], ajuste: false },
              { mes: 'Setembro', datas: ['04/09', '18/09'], ajuste: false },
              { mes: 'Outubro', datas: ['02/10', '16/10', '30/10'], ajuste: true },
              { mes: 'Novembro', datas: ['13/11', '27/11'], ajuste: true, nota: '20/11 removido por feriado' },
              { mes: 'Dezembro', datas: ['11/12'], ajuste: true, nota: '25/12 removido — Natal' },
            ].map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item.mes}>
                <Box
                  sx={{
                    backgroundColor: item.ajuste ? 'rgba(245, 185, 66, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                    border: `1px solid ${item.ajuste ? 'rgba(245, 185, 66, 0.2)' : 'rgba(255, 255, 255, 0.06)'}`,
                    borderRadius: '8px',
                    padding: '12px',
                    marginBottom: '8px',
                    minHeight: '120px',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    zIndex: 1,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      marginBottom: '8px',
                      color: item.ajuste ? '#f5b942' : '#fff',
                    }}
                  >
                    {item.ajuste && '⚠️ '}
                    {item.mes}
                  </Typography>
                  {item.nota && (
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontSize: '0.75rem',
                        opacity: 0.8,
                        marginBottom: '6px',
                        fontStyle: 'italic',
                      }}
                    >
                      {item.nota}
                    </Typography>
                  )}
                  <Typography
                    component="ul"
                    sx={{
                      listStyle: 'none',
                      padding: 0,
                      margin: 0,
                      fontFamily: "'Poppins', sans-serif",
                      opacity: 0.9,
                    }}
                  >
                    {item.datas.map((data) => (
                      <li key={data} style={{ marginBottom: '4px' }}>
                        • {data}
                      </li>
                    ))}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
          <Box
            sx={{
              marginTop: '16px',
              padding: '12px',
              backgroundColor: 'rgba(245, 185, 66, 0.1)',
              borderRadius: '8px',
              border: '1px solid rgba(245, 185, 66, 0.2)',
            }}
          >
            <Typography
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.9rem',
                opacity: 0.9,
              }}
            >
              <strong>Nota:</strong> Se desejar um último encontro antes do recesso, há a opção de <strong>08/01/2027</strong> (sexta) para manter a quinzenalidade.
            </Typography>
          </Box>
        </Box>

        <SectionTitle>💰 Investimento</SectionTitle>
        <Box
          sx={{
            backgroundColor: 'rgba(245, 185, 66, 0.15)',
            border: '1px solid rgba(245, 185, 66, 0.3)',
            borderRadius: '10px',
            padding: '16px',
            marginBottom: '24px',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: '1.3rem',
              marginBottom: '12px',
              color: '#f5b942',
            }}
          >
            R$ 300 por mês
          </Typography>
          <Box
            component="ul"
            sx={{
              paddingLeft: '20px',
              margin: 0,
              fontFamily: "'Poppins', sans-serif",
              opacity: 0.9,
              lineHeight: 2,
            }}
          >
            <li>Pagamento via <strong>cartão de crédito (até 12x)</strong></li>
            <li>Pagamento via <strong>PIX</strong></li>
            <li>Pagamento via <strong>débito</strong></li>
          </Box>
          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              opacity: 0.9,
              marginTop: '12px',
              fontSize: '0.9rem',
            }}
          >
            A matrícula garante sua vaga. O link de acesso ao Zoom será enviado na semana de início da turma.
          </Typography>
        </Box>

        <SectionTitle>✨ Para quem é essa mentoria?</SectionTitle>
        <Box
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid rgba(255, 255, 255, 0.06)',
            borderRadius: '10px',
            padding: '16px',
            marginBottom: '24px',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              opacity: 0.9,
              marginBottom: '12px',
            }}
          >
            A <strong>Mentoria & Supervisão Clínica ICAP</strong> é ideal para profissionais e estudantes que desejam:
          </Typography>
          <Box
            component="ul"
            sx={{
              paddingLeft: '20px',
              margin: 0,
              fontFamily: "'Poppins', sans-serif",
              opacity: 0.9,
              lineHeight: 2,
            }}
          >
            <li>sentir mais segurança no consultório</li>
            <li>fortalecer sua técnica terapêutica</li>
            <li>aprender a manejar situações difíceis</li>
            <li>aprofundar o uso de modelos baseados em evidências</li>
            <li>discutir casos de forma respeitosa e orientada</li>
            <li>crescer profissionalmente com acompanhamento próximo</li>
          </Box>
        </Box>

        {/* Botões de ação */}
        <Box
          sx={{
            marginTop: '32px',
            textAlign: 'center',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'center',
          }}
        >
          <Button
            variant="outlined"
            sx={{
              borderColor: '#ffffff',
              color: '#ffffff',
              fontWeight: 'bold',
              textTransform: 'none',
              padding: '0.8rem 1.6rem',
              borderRadius: '25px',
              fontFamily: "'Poppins', sans-serif",
              '&:hover': {
                borderColor: '#f0f0f0',
                backgroundColor: 'rgba(255,255,255,0.08)',
              },
            }}
            href="https://wa.me/5551991599963?text=Olá!%20Tenho%20interesse%20na%20Mentoria%20%26%20Supervisão%20Clínica%20ICAP."
            target="_blank"
            rel="noopener noreferrer"
          >
            Solicitar link de pagamento
          </Button>
          <Button
            variant="contained"
            href="https://forms.gle/VXnhATa3UDoPgSFNA"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              backgroundColor: '#ffffff',
              color: '#000000',
              fontWeight: 'bold',
              textTransform: 'none',
              padding: '0.8rem 2.4rem',
              borderRadius: '25px',
              fontFamily: "'Poppins', sans-serif",
              '&:hover': {
                backgroundColor: '#f0f0f0',
              },
            }}
          >
            Formulário de inscrição
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Mentoria;


