/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  computed,
  reatomNumber,
  withAsyncData,
  withSearchParams,
  wrap,
  withCache,
  schedule,
} from "@reatom/core";
import { withSsr } from "../reatom-rsc";

export const page = reatomNumber(1, "fetchEpisodes.page").extend(
  withSearchParams("page", Number),
);

type Response = {
  info: any;
  results: any[];
};

export const fetchEpisodes = computed(async () => {
  const p = page();

  const response = await wrap(
    schedule(() => fetch(`https://rickandmortyapi.com/api/episode?page=${p}`)),
  );
  return wrap(response.json()) as Promise<Response>;
}, "fetchEpisodes").extend(
  withAsyncData(),
  withCache({ withPersist: withSsr }),
);

fetchEpisodes.data.extend(withSsr(fetchEpisodes.data.name));
