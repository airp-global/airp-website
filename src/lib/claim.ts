/** The claim page's data: what a wallet bought, what has unlocked and when the next part opens. */
import { PLANNED_TGE } from '../content/site';
import { call, fromWei, pad, PRESALE_CONTRACT, SEL, words, ZERO } from './chain';
import { mined, send } from './wallet';

export const PERIOD = 30 * 24 * 3600 * 1000;
/** Percent unlocked at the TGE and on each of the four dates after it. Mirrors AirpPresale.vestedOf. */
export const UNLOCKS = [25, 43.75, 62.5, 81.25, 100];

export type Vesting = { purchased: number; claimed: number; claimable: number; claimableWei: bigint; tge: number };
export const plannedTge = () => Date.parse(PLANNED_TGE);
export const hasContract = () => PRESALE_CONTRACT !== ZERO;

const one = async (data: string) => words(await call(PRESALE_CONTRACT, data))[0];
export const readTge = async () => Number(await one(SEL.tgeTime)) * 1000;
export async function readVesting(address: string): Promise<Vesting> {
  const a = pad(address);
  const [purchased, claimed, claimable, tge] = await Promise.all([one(SEL.purchased + a), one(SEL.claimed + a), one(SEL.claimable + a), readTge()]);
  return { purchased: fromWei(purchased), claimed: fromWei(claimed), claimable: fromWei(claimable), claimableWei: claimable, tge };
}

export async function claimTokens() {
  const hash = await send(PRESALE_CONTRACT, SEL.claim);
  await mined(hash);
  return hash;
}
