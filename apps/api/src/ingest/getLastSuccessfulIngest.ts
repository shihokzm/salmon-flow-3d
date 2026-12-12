import { supabase } from '../db/client';
export async function getLastSuccessfulIngest(): Promise<string | null> {
  const lastSuccessfulIngest = await supabase
    .from('ingest_runs')
    .select('finished_at')
    .eq('status', 'success')
    .order('finished_at', { ascending: false })
    .limit(1);

  if (lastSuccessfulIngest.error) {
    throw new Error(
      lastSuccessfulIngest.error.code +
        ': ' +
        lastSuccessfulIngest.error.message,
    );
  } else {
    const lastSuccessTime = lastSuccessfulIngest.data?.[0]?.finished_at;
    return lastSuccessTime ? lastSuccessTime : null;
  }
}
