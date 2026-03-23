import { useState, useEffect, useCallback } from 'react';
import {
  Box, Container, Typography, TextField,
  Button, Chip, Stack, Divider, IconButton, Snackbar, Alert
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import YouTubeIcon from '@mui/icons-material/YouTube';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import Logo from './Logo';

// ── Launch date: change this to your real date ──
const LAUNCH_DATE = new Date('2026-03-30T00:00:00');

const LOCATIONS = ['Dubai', 'Bangkok', 'Bali', 'Morocco', 'London', 'Cancun'];

function useCountdown(target) {
  const calc = useCallback(() => {
    const diff = target - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days:    Math.floor(diff / 86400000),
      hours:   Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  }, [target]);
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, [calc]);
  return time;
}

function CountBox({ value, label }) {
  return (
    <Box sx={{ textAlign: 'center', minWidth: { xs: 64, sm: 90 } }}>
      <Box
        sx={{
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.15)',
          borderRadius: 2,
          px: { xs: 1.5, sm: 2.5 },
          py: { xs: 1.5, sm: 2 },
          backdropFilter: 'blur(10px)',
          mb: 1,
        }}
      >
        <Typography
          sx={{
            fontSize: { xs: '1.8rem', sm: '2.8rem', md: '3.5rem' },
            fontWeight: 800,
            background: 'linear-gradient(180deg, #FFFFFF 0%, #90CAF9 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {String(value).padStart(2, '0')}
        </Typography>
      </Box>
      <Typography sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
        {label}
      </Typography>
    </Box>
  );
}

export default function ComingSoon() {
  const { days, hours, minutes, seconds } = useCountdown(LAUNCH_DATE);
  const [email, setEmail]     = useState('');
  const [open, setOpen]       = useState(false);
  const [error, setError]     = useState(false);

  const handleSubmit = () => {
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) { setError(true); return; }
    setError(false);
    setOpen(true);
    setEmail('');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0A1628 0%, #0D2137 40%, #0A1628 100%)',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ── Background Decoration ── */}
      <Box sx={{
        position: 'absolute', top: '-20%', right: '-10%',
        width: { xs: '300px', md: '600px' }, height: { xs: '300px', md: '600px' },
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(21,101,192,0.18) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <Box sx={{
        position: 'absolute', bottom: '-15%', left: '-8%',
        width: { xs: '250px', md: '500px' }, height: { xs: '250px', md: '500px' },
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(30,136,229,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* ── Top Bar ── */}
      <Box
        component="header"
        sx={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          px: { xs: 3, md: 6 }, py: 3,
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <Logo size="medium" />
        <Stack direction="row" spacing={0.5}>
          {[
            { icon: <InstagramIcon />, href: 'https://instagram.com/airatg', color: '#E1306C' },
            { icon: <FacebookIcon />, href: 'https://facebook.com/airatg', color: '#1877F2' },
            { icon: <YouTubeIcon />, href: 'https://youtube.com/@airatg', color: '#FF0000' },
            { icon: <LinkedInIcon />, href: 'https://linkedin.com/company/airatg', color: '#0A66C2' },
            { icon: <WhatsAppIcon />, href: 'https://wa.me/airatg', color: '#25D366' },
          ].map(({ icon, href, color }, i) => (
            <IconButton
              key={i}
              component="a"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: 'rgba(255,255,255,0.5)',
                transition: 'all 0.2s',
                '&:hover': { color, transform: 'translateY(-2px)' },
              }}
            >
              {icon}
            </IconButton>
          ))}
        </Stack>
      </Box>

      {/* ── Main Content ── */}
      <Container maxWidth="md" sx={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', py: { xs: 6, md: 4 } }}>

        {/* Badge */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
          <Chip
            label="🚀 Launching Soon"
            sx={{
              background: 'rgba(21,101,192,0.25)',
              border: '1px solid rgba(30,136,229,0.4)',
              color: '#90CAF9',
              fontWeight: 600,
              letterSpacing: '0.1em',
              px: 1,
            }}
          />
        </Box>

        {/* Headline */}
        <Typography
          variant="h1"
          align="center"
          sx={{
            fontSize: { xs: '2.2rem', sm: '3rem', md: '4rem' },
            fontWeight: 800,
            background: 'linear-gradient(135deg, #FFFFFF 0%, #90CAF9 50%, #FFD700 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1.15,
            mb: 2,
          }}
        >
          Something Amazing<br />Is Coming
        </Typography>

        <Typography
          align="center"
          sx={{
            color: 'rgba(255,255,255,0.55)',
            fontSize: { xs: '0.95rem', md: '1.1rem' },
            maxWidth: 520,
            mx: 'auto',
            mb: 6,
            lineHeight: 1.7,
          }}
        >
          AIR ATG CO-STAY — Where Luxury Meets Tranquility. Affordable shared living across 6 iconic destinations worldwide.
        </Typography>

        {/* Countdown */}
        <Stack direction="row" spacing={{ xs: 1.5, sm: 3 }} justifyContent="center" mb={7}>
          <CountBox value={days}    label="Days"    />
          <CountBox value={hours}   label="Hours"   />
          <CountBox value={minutes} label="Minutes" />
          <CountBox value={seconds} label="Seconds" />
        </Stack>

        <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)', mb: 5 }} />

        {/* Newsletter */}
        <Box sx={{ textAlign: 'center', mb: 5 }}>
          <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 600, mb: 0.8, fontSize: '1rem' }}>
            Be the First to Know
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', mb: 3 }}>
            Get notified when we launch. No spam, ever.
          </Typography>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={1.5}
            justifyContent="center"
            alignItems="flex-start"
            sx={{ maxWidth: 480, mx: 'auto' }}
          >
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={error}
              helperText={error ? 'Please enter a valid email' : ''}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              InputProps={{ startAdornment: <EmailIcon sx={{ color: 'rgba(255,255,255,0.3)', mr: 1, fontSize: 20 }} /> }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  background: 'rgba(255,255,255,0.06)',
                  borderRadius: 2,
                  color: '#fff',
                  '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' },
                  '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
                  '&.Mui-focused fieldset': { borderColor: '#1E88E5' },
                },
                '& .MuiInputBase-input::placeholder': { color: 'rgba(255,255,255,0.35)' },
              }}
            />
            <Button
              variant="contained"
              onClick={handleSubmit}
              sx={{
                px: 4, py: 1.85,
                borderRadius: 2,
                fontWeight: 700,
                whiteSpace: 'nowrap',
                background: 'linear-gradient(135deg, #1565C0, #1E88E5)',
                boxShadow: '0 4px 20px rgba(21,101,192,0.45)',
                '&:hover': { background: 'linear-gradient(135deg, #1E88E5, #42A5F5)', transform: 'translateY(-1px)' },
                transition: 'all 0.2s',
                minWidth: { xs: '100%', sm: 'auto' },
              }}
            >
              Notify Me
            </Button>
          </Stack>
        </Box>

        {/* Locations */}
        <Box sx={{ textAlign: 'center' }}>
          <Typography sx={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.7rem', letterSpacing: '0.25em', textTransform: 'uppercase', mb: 2 }}>
            <LocationOnIcon sx={{ fontSize: 12, mr: 0.5, verticalAlign: 'middle' }} />
            Our Destinations
          </Typography>
          <Stack direction="row" flexWrap="wrap" justifyContent="center" gap={1}>
            {LOCATIONS.map((loc) => (
              <Chip
                key={loc}
                label={loc}
                size="small"
                sx={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: 'rgba(255,255,255,0.6)',
                  fontSize: '0.75rem',
                  '&:hover': { background: 'rgba(21,101,192,0.25)', borderColor: '#1E88E5', color: '#fff' },
                  transition: 'all 0.2s',
                }}
              />
            ))}
          </Stack>
        </Box>
      </Container>

      {/* ── Footer ── */}
      <Box
        component="footer"
        sx={{
          textAlign: 'center', py: 3,
          borderTop: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <Typography sx={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.75rem' }}>
          © {new Date().getFullYear()} AIR ATG CO-STAY. All rights reserved. &nbsp;|&nbsp; www.airatg.com
        </Typography>
      </Box>

      {/* ── Snackbar ── */}
      <Snackbar open={open} autoHideDuration={4000} onClose={() => setOpen(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" onClose={() => setOpen(false)} sx={{ fontWeight: 600 }}>
          🎉 You&apos;re on the list! We&apos;ll notify you at launch.
        </Alert>
      </Snackbar>
    </Box>
  );
}