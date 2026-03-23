import { Box, Typography } from '@mui/material';
import FlightIcon from '@mui/icons-material/Flight';

export default function Logo({ size = 'medium', showTagline = false }) {
  const sizes = {
    small:  { icon: 28, title: '1.2rem', sub: '0.55rem' },
    medium: { icon: 40, title: '1.6rem', sub: '0.65rem' },
    large:  { icon: 60, title: '2.4rem', sub: '0.85rem' },
  };

  const s = sizes[size];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
      {/* Icon + Brand Name Row */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        {/* Icon Badge */}
        <Box
          sx={{
            width: s.icon,
            height: s.icon,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #1565C0, #1E88E5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 15px rgba(21, 101, 192, 0.5)',
          }}
        >
          <FlightIcon sx={{ color: '#fff', fontSize: s.icon * 0.55 }} />
        </Box>

        {/* Text */}
        <Box>
          <Typography
            sx={{
              fontSize: s.title,
              fontWeight: 800,
              letterSpacing: '0.12em',
              lineHeight: 1,
              background: 'linear-gradient(90deg, #FFFFFF, #90CAF9)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            AIR ATG
          </Typography>
          <Typography
            sx={{
              fontSize: s.sub,
              fontWeight: 600,
              letterSpacing: '0.3em',
              color: '#FFD700',
              lineHeight: 1.2,
            }}
          >
            CO-STAY
          </Typography>
        </Box>
      </Box>

      {/* Optional Tagline */}
      {showTagline && (
        <Typography
          sx={{
            fontSize: '0.65rem',
            color: 'rgba(255,255,255,0.55)',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            mt: 0.5,
          }}
        >
          Where Luxury Meets Tranquility
        </Typography>
      )}
    </Box>
  );
}