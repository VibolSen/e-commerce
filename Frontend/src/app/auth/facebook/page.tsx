'use client';

import { Suspense } from 'react';
import { useSocialAuthenticateMutation } from '@/redux/features/authApiSlice';
import { useSocialAuth } from '@/hooks';
import { Spinner } from '@/components/common';

function FacebookAuth() {
	const [facebookAuthenticate] = useSocialAuthenticateMutation();
	useSocialAuth(facebookAuthenticate, 'facebook');
	return <Spinner lg />;
}

export default function Page() {
	return (
		<div className='my-8 flex justify-center items-center'>
			<Suspense fallback={<Spinner lg />}>
				<FacebookAuth />
			</Suspense>
		</div>
	);
}
