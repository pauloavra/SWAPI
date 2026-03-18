import { Pagination } from '../components/pagination';
import { pageAtom, resourceAtom } from '../atoms/swapi';
import { useAtom } from 'jotai';
import { fetchSwapiResource } from '../api/swapi';
import { useQuery } from '@tanstack/react-query';
import { SwapiGrid } from '../components/swapGrid';

export const HomePage = () => {
  const [resource] = useAtom(resourceAtom);
  const [page, setPage] = useAtom(pageAtom);

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['swapi', resource, page],
    queryFn: () => fetchSwapiResource(resource, page),
  });

  return (
    data && (
      <>
        <section
          aria-labelledby="products-heading"
          className="mx-auto max-w-7xl overflow-hidden sm:px-6 lg:px-8"
        >
          <div className="-mx-px grid grid-cols-2 border-l border-gray-200 sm:mx-0 md:grid-cols-2 lg:grid-cols-5">
            {isPending && <p>Loading...</p>}

            {isError && <p>Error: {(error as Error).message}</p>}

            {data && <SwapiGrid data={data} />}
          </div>
        </section>

        <Pagination
          currentPage={page}
          totalPages={Math.ceil(data.count / 10)}
          onPageChange={setPage}
        />
      </>
    )
  );
};
