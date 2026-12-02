import React from 'react';

export default function ResumeLink({ path, label }) {
    return (
        <a className="button button--secondary portfolio-download" href={path} download>
            {label}
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <path d="M12 3v12m-5-5 5 5 5-5M5 16v4h14v-4" />
            </svg>
        </a>
    );
}
