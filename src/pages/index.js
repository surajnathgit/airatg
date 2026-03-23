import Head from 'next/head';
import ComingSoon from '../components/ComingSoon';

export default function Home() {
  return (
    <>
      <Head>
        <title>AIR ATG CO-STAY — Coming Soon</title>
        <meta name="description" content="AIR ATG CO-STAY - Where Luxury Meets Tranquility. Launching Soon." />
      </Head>
      <ComingSoon />
    </>
  );
}