"use client"
import { useSocialAuthenticateMutation } from '@/redux/features/authApiSlice';
import { useSocialAuth } from '@/hooks';
import { Spinner } from '@/components/common';
import { Suspense } from 'react';

function GoogleAuth() {
	const [googleAuthenticate] = useSocialAuthenticateMutation();
	useSocialAuth(googleAuthenticate, 'google-oauth2');
	return <Spinner lg />;
}

export default function Page() {
	return (
		<div className='flex justify-center items-center my-8'>
			<Suspense fallback={<Spinner lg />}>
				<GoogleAuth />
			</Suspense>
		</div>
	);
}
