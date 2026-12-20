import React from 'react';
import {Img, staticFile} from 'remotion';
import {BRAND} from '../brand';

// The original TOURIFY logo, unmodified, on a white plate so the blue stays readable over any footage.
export const LogoPlate: React.FC<{width: number}> = ({width}) => {
	if (!BRAND.LOGO_FILE) return null;
	return (
		<div style={{background: '#FFFFFF', borderRadius: 34, padding: `${width * 0.05}px ${width * 0.07}px`, boxShadow: '0 18px 50px rgba(0,0,0,0.45)'}}>
			<Img src={staticFile(BRAND.LOGO_FILE)} style={{width, height: 'auto', display: 'block'}} />
		</div>
	);
};
