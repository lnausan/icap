/* eslint-disable react/prop-types */
import { useEffect } from 'react';
import { Box, Typography, Grid, Chip, Divider, Button } from '@mui/material';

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

const Workshops = () => {
  // Garante que, ao entrar na página de cursos, o topo seja exibido.
  useEffect(() => {
    // Em alguns navegadores SPA o scroll pode persistir; forçamos reset.
    const scrollToTop = () => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    // Execução imediata e após o render inicial.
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
          Workshops & Cursos de Extensão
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
          Formação avançada em saúde mental, baseada em evidências e aplicada à
          prática clínica.
        </Typography>

        <Grid container spacing={4}>
          {/* Curso 1 - Clínica do Amor */}
          <Grid item xs={12}>
            <Box
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                borderRadius: '16px',
                padding: { xs: '20px', md: '28px' },
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 2,
                  marginBottom: '12px',
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 700,
                    color: '#ff4b5c',
                    textShadow: '0 0 12px rgba(255, 75, 92, 0.55)',
                  }}
                >
                  Clínica do Amor: Neurociência, Apego e Intervenções Baseadas
                  em Evidências
                </Typography>
                <Chip
                  label="Curso de Extensão · 60h"
                  color="primary"
                  sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.12)',
                    color: '#fff',
                    fontFamily: "'Poppins', sans-serif",
                  }}
                />
              </Box>

              <Typography
                variant="body2"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  opacity: 0.8,
                  marginBottom: '16px',
                }}
              >
                Online ao vivo (síncrono) + materiais complementares
                (assíncrono)
              </Typography>

              <SectionTitle>Público-alvo</SectionTitle>
              <Typography
                variant="body2"
                sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}
              >
                Psicólogos, psiquiatras, profissionais de saúde mental,
                estudantes de psicologia e áreas afins.
              </Typography>

              <SectionTitle>Justificativa</SectionTitle>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  opacity: 0.9,
                  marginBottom: '8px',
                }}
              >
                As demandas clínicas relacionadas ao amor — vínculos, atração,
                ciúme, padrões repetitivos, insegurança, sofrimento
                pós-rompimento — têm crescido significativamente. A prática
                clínica exige intervenções baseadas em evidências integrando
                neurociência, teoria do apego, psicologia evolucionista, ciência
                dos relacionamentos e TCC. O curso oferece ferramentas
                contemporâneas para avaliação e intervenção de forma ética,
                científica e aplicável à clínica real.
              </Typography>

              <SectionTitle>Objetivo geral</SectionTitle>
              <Typography
                variant="body2"
                sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}
              >
                Capacitar profissionais para avaliar, compreender e intervir em
                questões amorosas a partir de modelos empiricamente validados.
              </Typography>

              <SectionTitle>Objetivos específicos</SectionTitle>
              <Box
                component="ul"
                sx={{
                  paddingLeft: '20px',
                  margin: 0,
                  fontFamily: "'Poppins', sans-serif",
                  opacity: 0.9,
                }}
              >
                <li>Compreender a neurobiologia do amor, da atração e da rejeição.</li>
                <li>Avaliar padrões de apego e suas manifestações clínicas.</li>
                <li>
                  Identificar distorções cognitivas e padrões disfuncionais de
                  relacionamento.
                </li>
                <li>
                  Aplicar intervenções TCC específicas para ciúme, insegurança e
                  dependência afetiva.
                </li>
                <li>
                  Desenvolver estratégias de regulação emocional baseadas em
                  evidências.
                </li>
                <li>
                  Conduzir processos terapêuticos para luto amoroso e
                  reorganização da vida.
                </li>
              </Box>

              <SectionTitle>Conteúdos programáticos (12 módulos de 5h)</SectionTitle>
              <Box
                component="ul"
                sx={{
                  paddingLeft: '20px',
                  margin: 0,
                  fontFamily: "'Poppins', sans-serif",
                  opacity: 0.9,
                }}
              >
                <li>Introdução científica ao amor</li>
                <li>Neurociência da atração e da paixão</li>
                <li>Apego adulto e impacto clínico</li>
                <li>Avaliação em relacionamentos</li>
                <li>TCC aplicada à vida amorosa</li>
                <li>Regulação emocional</li>
                <li>Comunicação e responsividade</li>
                <li>Ciúme, insegurança e ansiedade de relacionamento</li>
                <li>Padrões de repetição e escolha de parceiros</li>
                <li>Dor social e rejeição</li>
                <li>Luto amoroso e recomeço</li>
                <li>Diversidade e modelos relacionais contemporâneos</li>
              </Box>

              <SectionTitle>Metodologia</SectionTitle>
              <Box
                component="ul"
                sx={{
                  paddingLeft: '20px',
                  margin: 0,
                  fontFamily: "'Poppins', sans-serif",
                  opacity: 0.9,
                }}
              >
                <li>Aulas dialogadas</li>
                <li>Estudos de caso</li>
                <li>Role-play e treino de habilidades</li>
                <li>Aplicação de instrumentos científicos</li>
                <li>Trilhas práticas supervisionadas</li>
                <li>Elaboração de protocolo clínico individual</li>
              </Box>

              <SectionTitle>Avaliação</SectionTitle>
              <Typography
                variant="body2"
                sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}
              >
                Participação, atividades práticas e entrega de Projeto Final
                contendo plano de intervenção baseado em evidências.
              </Typography>

              <SectionTitle>Certificação</SectionTitle>
              <Typography
                variant="body2"
                sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9, marginBottom: '16px' }}
              >
                Certificado ICAP — 60h, conforme participação e entrega das
                atividades avaliativas.
              </Typography>

              <SectionTitle>Investimento e Formas de Pagamento</SectionTitle>
              <Box
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '10px',
                  padding: '16px',
                  marginBottom: '16px',
                }}
              >
                {/* Estrutura de Preços */}
                <Box
                  sx={{
                    backgroundColor: 'rgba(255, 75, 92, 0.15)',
                    border: '1px solid rgba(255, 75, 92, 0.3)',
                    borderRadius: '8px',
                    padding: '14px',
                    marginBottom: '20px',
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      marginBottom: '12px',
                      textAlign: 'center',
                    }}
                  >
                    💰 Investimento
                  </Typography>
                  
                  <Box sx={{ marginBottom: '12px' }}>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        opacity: 0.8,
                        fontSize: '0.9rem',
                        textDecoration: 'line-through',
                        marginBottom: '4px',
                      }}
                    >
                      Preço original: R$ 600
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 700,
                        fontSize: '1.3rem',
                        color: '#ff4b5c',
                        marginBottom: '8px',
                      }}
                    >
                      🔥 Promoção até 31/12: R$ 420
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontSize: '0.85rem',
                        opacity: 0.9,
                      }}
                    >
                      30% OFF — Economia de R$ 180
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      marginTop: '12px',
                      paddingTop: '12px',
                      borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 600,
                        fontSize: '0.95rem',
                        marginBottom: '8px',
                      }}
                    >
                      🌟 Combo Completo (Amor + Luto):
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        opacity: 0.8,
                        fontSize: '0.9rem',
                        textDecoration: 'line-through',
                        marginBottom: '4px',
                      }}
                    >
                      De R$ 1.200
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 700,
                        fontSize: '1.2rem',
                        color: '#ff4b5c',
                        marginBottom: '4px',
                      }}
                    >
                      Por R$ 756
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontSize: '0.85rem',
                        opacity: 0.9,
                      }}
                    >
                      30% OFF em cada curso + 10% extra no combo
                      <br />
                      Economia total: R$ 444
                    </Typography>
                  </Box>
                </Box>

                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    opacity: 0.9,
                    marginBottom: '12px',
                    fontWeight: 600,
                  }}
                >
                  Para facilitar sua inscrição, oferecemos três modalidades de pagamento:
                </Typography>

                <Box sx={{ marginBottom: '16px' }}>
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      marginBottom: '8px',
                      color: '#ff4b5c',
                    }}
                  >
                    1) Cartão de Crédito
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      paddingLeft: '20px',
                      margin: 0,
                      fontFamily: "'Poppins', sans-serif",
                      opacity: 0.9,
                    }}
                  >
                    <li>Parcelamento em até 12x</li>
                    <li>Seguro e prático</li>
                    <li>A inscrição é confirmada na hora</li>
                    <li>O acesso ao curso é liberado somente na data de início das aulas</li>
                  </Box>
                </Box>

                <Box sx={{ marginBottom: '16px' }}>
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      marginBottom: '8px',
                      color: '#ff4b5c',
                    }}
                  >
                    2) PIX (à vista)
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      paddingLeft: '20px',
                      margin: 0,
                      fontFamily: "'Poppins', sans-serif",
                      opacity: 0.9,
                    }}
                  >
                    <li>Pagamento rápido e sem taxas</li>
                    <li>Confirmação manual da matrícula pela equipe</li>
                    <li>Acesso liberado apenas quando o curso iniciar</li>
                  </Box>
                </Box>

                <Box sx={{ marginBottom: '12px' }}>
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      marginBottom: '8px',
                      color: '#ff4b5c',
                    }}
                  >
                    3) Cartão de Débito
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      paddingLeft: '20px',
                      margin: 0,
                      fontFamily: "'Poppins', sans-serif",
                      opacity: 0.9,
                    }}
                  >
                    <li>Pagamento à vista</li>
                    <li>Confirmação manual pela equipe</li>
                    <li>Acesso disponibilizado somente na data de início</li>
                  </Box>
                </Box>

                <Box
                  sx={{
                    marginTop: '12px',
                    padding: '10px',
                    backgroundColor: 'rgba(255, 75, 92, 0.1)',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 75, 92, 0.2)',
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      fontSize: '0.9rem',
                    }}
                  >
                    🔒 Importante:
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      opacity: 0.9,
                      fontSize: '0.9rem',
                      marginTop: '4px',
                    }}
                  >
                    A matrícula garante sua vaga. O acesso ao ambiente é liberado somente na data oficial de abertura da turma.
                  </Typography>
                </Box>
              </Box>

              <SectionTitle>Cronograma</SectionTitle>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                  gap: 2,
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '12px',
                  padding: '12px',
                  marginBottom: '12px',
                }}
              >
                <Box>
                  <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                    Duração e carga horária
                  </Typography>
                  <Typography sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}>
                    60h · 05/02/2026 → 25/06/2026
                  </Typography>
                  <Typography sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}>
                    Quintas · 18h–21h · 19 encontros síncronos + 1 assíncrono
                  </Typography>
                </Box>
                <Box>
                  <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                    Ajustes de agenda
                  </Typography>
                  <Typography sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}>
                    Pausa Carnaval · Pausa férias julho
                  </Typography>
                  <Typography sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}>
                    04/06 — Atividade assíncrona (Corpus Christi)
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  marginBottom: '16px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <Chip
                  label="100% síncrono com 1 encontro assíncrono"
                  sx={{ backgroundColor: 'rgba(255, 75, 92, 0.16)', color: '#fff' }}
                />
                <Chip
                  label="Quintas-feiras · noite"
                  sx={{ backgroundColor: 'rgba(255, 75, 92, 0.16)', color: '#fff' }}
                />
              </Box>

              <Box
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  marginBottom: '16px',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 600,
                    marginBottom: '8px',
                  }}
                >
                  Datas por mês (2026)
                </Typography>
                <Grid container spacing={1.5}>
                  {[
                    {
                      mes: 'Fevereiro',
                      datas: ['05/02', '12/02', '19/02 — Pausa Carnaval', '26/02'],
                    },
                    {
                      mes: 'Março',
                      datas: ['05/03', '12/03', '19/03', '26/03'],
                    },
                    {
                      mes: 'Abril',
                      datas: ['02/04', '09/04', '16/04', '23/04', '30/04'],
                    },
                    {
                      mes: 'Maio',
                      datas: ['07/05', '14/05', '21/05', '28/05'],
                    },
                    {
                      mes: 'Junho',
                      datas: ['04/06 — Atividade assíncrona (Corpus Christi)', '11/06', '18/06', '25/06 — Encerramento'],
                    },
                  ].map((item) => (
                    <Grid item xs={12} sm={6} md={4} key={item.mes}>
                      <Typography
                        sx={{
                          fontFamily: "'Poppins', sans-serif",
                          fontWeight: 600,
                          color: '#f5b942',
                        }}
                      >
                        {item.mes}
                      </Typography>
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
                            {data}
                          </li>
                        ))}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* Formulário de inscrição - Clínica do Amor */}
              <Box
                sx={{
                  marginTop: '16px',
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
                  href="https://wa.me/5551991599963?text=Olá!%20Quero%20solicitar%20o%20link%20de%20pagamento%20da%20Clínica%20do%20Amor."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Solicitar link de pagamento
                </Button>
                <Button
                  variant="contained"
                  href="https://forms.gle/heVkuoozXCaYznRH6"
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

              {/* Formulário abre direto em nova aba; iframe removido para evitar bloqueios */}
            </Box>
          </Grid>

          {/* Divider between courses */}
          <Grid item xs={12}>
            <Divider
              sx={{
                borderColor: 'rgba(255, 255, 255, 0.16)',
                marginY: '8px',
              }}
            />
          </Grid>

          {/* Curso 2 - Clínica do Luto */}
          <Grid item xs={12}>
            <Box
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.04)',
                borderRadius: '16px',
                padding: { xs: '20px', md: '28px' },
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 2,
                  marginBottom: '12px',
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 700,
                    color: '#f5b942',
                    textShadow: '0 0 12px rgba(245, 185, 66, 0.45)',
                  }}
                >
                  Clínica do Luto: Avaliação, Neurociência e Intervenção
                  Baseada em Evidências
                </Typography>
                <Chip
                  label="Curso de Extensão · 60h"
                  color="primary"
                  sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.12)',
                    color: '#fff',
                    fontFamily: "'Poppins', sans-serif",
                  }}
                />
              </Box>

              <Typography
                variant="body2"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  opacity: 0.8,
                  marginBottom: '16px',
                }}
              >
                Online ao vivo (síncrono) + materiais complementares
                (assíncrono)
              </Typography>

              <SectionTitle>Público-alvo</SectionTitle>
              <Typography
                variant="body2"
                sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}
              >
                Psicólogos, psiquiatras, médicos, enfermeiros, profissionais de
                saúde mental e estudantes de psicologia.
              </Typography>

              <SectionTitle>Justificativa</SectionTitle>
              <Typography
                variant="body2"
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  opacity: 0.9,
                  marginBottom: '8px',
                }}
              >
                O luto é um processo adaptativo, mas pode evoluir para quadros
                como Transtorno de Luto Prolongado (TLP), com consequências
                emocionais e funcionais severas. A clínica contemporânea demanda
                intervenções cientificamente embasadas, como CGT, TCC e Terapia
                do Significado, além de competências para lidar com lutos
                traumáticos, não reconhecidos ou ambíguos. O curso capacita
                profissionais com base na literatura internacional mais atual,
                integrando avaliação rigorosa e prática clínica contemporânea.
              </Typography>

              <SectionTitle>Objetivo geral</SectionTitle>
              <Typography
                variant="body2"
                sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}
              >
                Formar profissionais capazes de avaliar, diferenciar e intervir
                em lutos normais, complicados e prolongados com rigor
                científico.
              </Typography>

              <SectionTitle>Objetivos específicos</SectionTitle>
              <Box
                component="ul"
                sx={{
                  paddingLeft: '20px',
                  margin: 0,
                  fontFamily: "'Poppins', sans-serif",
                  opacity: 0.9,
                }}
              >
                <li>
                  Compreender o funcionamento do luto segundo modelos
                  contemporâneos.
                </li>
                <li>Aplicar escalas e protocolos de avaliação (PG-13, ICG, etc.).</li>
                <li>
                  Diferenciar luto adaptativo de TLP (DSM-5-TR e CID-11).
                </li>
                <li>
                  Utilizar intervenções baseadas em evidências: CGT, TCC e
                  Meaning Reconstruction.
                </li>
                <li>
                  Manejar lutos traumáticos, coletivos e não reconhecidos.
                </li>
                <li>
                  Conduzir intervenções de emergência em contextos de crise e
                  risco suicida.
                </li>
              </Box>

              <SectionTitle>Conteúdos programáticos (12 módulos de 5h)</SectionTitle>
              <Box
                component="ul"
                sx={{
                  paddingLeft: '20px',
                  margin: 0,
                  fontFamily: "'Poppins', sans-serif",
                  opacity: 0.9,
                }}
              >
                <li>Fundamentos científicos do luto</li>
                <li>Neurociência do luto e dor social</li>
                <li>TLP: critérios e avaliação</li>
                <li>Instrumentos clínicos</li>
                <li>TCC aplicada ao luto</li>
                <li>Complicated Grief Therapy (CGT)</li>
                <li>Terapia do Significado</li>
                <li>Lutos não reconhecidos</li>
                <li>Luto traumático</li>
                <li>Populações específicas</li>
                <li>Intervenções emergenciais</li>
                <li>Continuidade do vínculo e adaptação</li>
              </Box>

              <SectionTitle>Metodologia</SectionTitle>
              <Box
                component="ul"
                sx={{
                  paddingLeft: '20px',
                  margin: 0,
                  fontFamily: "'Poppins', sans-serif",
                  opacity: 0.9,
                }}
              >
                <li>Aulas dialogadas</li>
                <li>Aplicação de escalas</li>
                <li>Simulações de entrevistas</li>
                <li>Role-play de CGT</li>
                <li>
                  Exercícios narrativos e rituais terapêuticos baseados em
                  evidência
                </li>
                <li>Supervisão prática</li>
                <li>Produção de plano clínico</li>
              </Box>

              <SectionTitle>Avaliação</SectionTitle>
              <Typography
                variant="body2"
                sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}
              >
                Participação, atividades práticas e elaboração de Projeto Final
                com protocolo clínico para luto prolongado.
              </Typography>

              <SectionTitle>Certificação</SectionTitle>
              <Typography
                variant="body2"
                sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9, marginBottom: '16px' }}
              >
                Certificado ICAP — 60h, conforme carga horária e atividades
                entregues.
              </Typography>

              <SectionTitle>Investimento e Formas de Pagamento</SectionTitle>
              <Box
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '10px',
                  padding: '16px',
                  marginBottom: '16px',
                }}
              >
                {/* Estrutura de Preços */}
                <Box
                  sx={{
                    backgroundColor: 'rgba(245, 185, 66, 0.15)',
                    border: '1px solid rgba(245, 185, 66, 0.3)',
                    borderRadius: '8px',
                    padding: '14px',
                    marginBottom: '20px',
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      marginBottom: '12px',
                      textAlign: 'center',
                    }}
                  >
                    💰 Investimento
                  </Typography>
                  
                  <Box sx={{ marginBottom: '12px' }}>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        opacity: 0.8,
                        fontSize: '0.9rem',
                        textDecoration: 'line-through',
                        marginBottom: '4px',
                      }}
                    >
                      Preço original: R$ 600
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 700,
                        fontSize: '1.3rem',
                        color: '#f5b942',
                        marginBottom: '8px',
                      }}
                    >
                      🔥 Promoção até 31/12: R$ 420
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontSize: '0.85rem',
                        opacity: 0.9,
                      }}
                    >
                      30% OFF — Economia de R$ 180
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      marginTop: '12px',
                      paddingTop: '12px',
                      borderTop: '1px solid rgba(255, 255, 255, 0.2)',
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 600,
                        fontSize: '0.95rem',
                        marginBottom: '8px',
                      }}
                    >
                      🌟 Combo Completo (Amor + Luto):
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        opacity: 0.8,
                        fontSize: '0.9rem',
                        textDecoration: 'line-through',
                        marginBottom: '4px',
                      }}
                    >
                      De R$ 1.200
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontWeight: 700,
                        fontSize: '1.2rem',
                        color: '#f5b942',
                        marginBottom: '4px',
                      }}
                    >
                      Por R$ 756
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "'Poppins', sans-serif",
                        fontSize: '0.85rem',
                        opacity: 0.9,
                      }}
                    >
                      30% OFF em cada curso + 10% extra no combo
                      <br />
                      Economia total: R$ 444
                    </Typography>
                  </Box>
                </Box>

                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    opacity: 0.9,
                    marginBottom: '12px',
                    fontWeight: 600,
                  }}
                >
                  Para facilitar sua inscrição, oferecemos três modalidades de pagamento:
                </Typography>

                <Box sx={{ marginBottom: '16px' }}>
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      marginBottom: '8px',
                      color: '#f5b942',
                    }}
                  >
                    1) Cartão de Crédito
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      paddingLeft: '20px',
                      margin: 0,
                      fontFamily: "'Poppins', sans-serif",
                      opacity: 0.9,
                    }}
                  >
                    <li>Parcelamento em até 12x</li>
                    <li>Seguro e prático</li>
                    <li>A inscrição é confirmada na hora</li>
                    <li>O acesso ao curso é liberado somente na data de início das aulas</li>
                  </Box>
                </Box>

                <Box sx={{ marginBottom: '16px' }}>
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      marginBottom: '8px',
                      color: '#f5b942',
                    }}
                  >
                    2) PIX (à vista)
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      paddingLeft: '20px',
                      margin: 0,
                      fontFamily: "'Poppins', sans-serif",
                      opacity: 0.9,
                    }}
                  >
                    <li>Pagamento rápido e sem taxas</li>
                    <li>Confirmação manual da matrícula pela equipe</li>
                    <li>Acesso liberado apenas quando o curso iniciar</li>
                  </Box>
                </Box>

                <Box sx={{ marginBottom: '12px' }}>
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      marginBottom: '8px',
                      color: '#f5b942',
                    }}
                  >
                    3) Cartão de Débito
                  </Typography>
                  <Box
                    component="ul"
                    sx={{
                      paddingLeft: '20px',
                      margin: 0,
                      fontFamily: "'Poppins', sans-serif",
                      opacity: 0.9,
                    }}
                  >
                    <li>Pagamento à vista</li>
                    <li>Confirmação manual pela equipe</li>
                    <li>Acesso disponibilizado somente na data de início</li>
                  </Box>
                </Box>

                <Box
                  sx={{
                    marginTop: '12px',
                    padding: '10px',
                    backgroundColor: 'rgba(245, 185, 66, 0.1)',
                    borderRadius: '8px',
                    border: '1px solid rgba(245, 185, 66, 0.2)',
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 600,
                      fontSize: '0.9rem',
                    }}
                  >
                    🔒 Importante:
                  </Typography>
                  <Typography
                    sx={{
                      fontFamily: "'Poppins', sans-serif",
                      opacity: 0.9,
                      fontSize: '0.9rem',
                      marginTop: '4px',
                    }}
                  >
                    A matrícula garante sua vaga. O acesso ao ambiente é liberado somente na data oficial de abertura da turma.
                  </Typography>
                </Box>
              </Box>

              <SectionTitle>Cronograma</SectionTitle>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                  gap: 2,
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '12px',
                  padding: '12px',
                  marginBottom: '12px',
                }}
              >
                <Box>
                  <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                    Duração e carga horária
                  </Typography>
                  <Typography sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}>
                    60h · 06/08/2026 → 17/12/2026
                  </Typography>
                  <Typography sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}>
                    Quintas, 18h–21h · 20 encontros
                  </Typography>
                </Box>
                <Box>
                  <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600 }}>
                    Pausas e feriados
                  </Typography>
                  <Typography sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}>
                    Sem feriados nacionais em quintas (ago–dez/2026)
                  </Typography>
                  <Typography sx={{ fontFamily: "'Poppins', sans-serif", opacity: 0.9 }}>
                    Cronograma linear, 100% síncrono
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  marginBottom: '16px',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontWeight: 600,
                    marginBottom: '8px',
                  }}
                >
                  Datas por mês (2026)
                </Typography>
                <Grid container spacing={1.5}>
                  {[
                    { mes: 'Agosto', datas: ['06/08', '13/08', '20/08', '27/08'] },
                    { mes: 'Setembro', datas: ['03/09', '10/09', '17/09', '24/09'] },
                    { mes: 'Outubro', datas: ['01/10', '08/10', '15/10', '22/10', '29/10'] },
                    { mes: 'Novembro', datas: ['05/11', '12/11', '19/11', '26/11'] },
                    { mes: 'Dezembro', datas: ['03/12', '10/12', '17/12 — Encerramento'] },
                  ].map((item) => (
                    <Grid item xs={12} sm={6} md={4} key={item.mes}>
                      <Typography
                        sx={{
                          fontFamily: "'Poppins', sans-serif",
                          fontWeight: 600,
                          color: '#f5b942',
                        }}
                      >
                        {item.mes}
                      </Typography>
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
                            {data}
                          </li>
                        ))}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* Formulário de inscrição - Clínica do Luto */}
              <Box
                sx={{
                  marginTop: '16px',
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
                  href="https://wa.me/5551991599963?text=Olá!%20Quero%20solicitar%20o%20link%20de%20pagamento%20da%20Clínica%20do%20Luto."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Solicitar link de pagamento
                </Button>
                <Button
                  variant="contained"
                  href="https://forms.gle/mFH5dZSD6EvhgkAz8"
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

              {/* Formulário abre direto em nova aba; iframe removido para evitar bloqueios */}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Workshops;


