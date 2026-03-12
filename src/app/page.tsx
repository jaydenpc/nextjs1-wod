"use client";
import 'bootstrap/dist/css/bootstrap.min.css';
import '../app/style.css';
import TopMenu from '../components/TopMenu';
import CenterMenu from '../components/CenterMenu';
import BottomMenu from '../components/BottomMenu';

const Home = () => {
  return (
      <main className='d-flex flex-column min-vh-100'>
        <TopMenu />
        <CenterMenu />
        <BottomMenu />
      </main>
  );
}

export default Home;
