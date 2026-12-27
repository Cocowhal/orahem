export type Activity = {
	type: number;
	name: string;
	details?: string;
	state?: string;
};

export type Activities = { coding?: Activity; listening?: Activity };

export async function getActivity(): Promise<Activities | undefined> {
	const res = await fetch('/api/activity');
	if (res.ok) return ((await res.json()) as Activities | null) ?? undefined;
}
