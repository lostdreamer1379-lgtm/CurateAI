import PageTransition from '@components/shared/PageTransition';
import Greeting from '@components/home/Greeting';
import AddToolForm from '@components/home/AddToolForm';

export default function HomePage() {
  return (
    <PageTransition>
      <div className="flex flex-col items-center px-2 pb-10">
        <Greeting />
        <AddToolForm />
      </div>
    </PageTransition>
  );
}
