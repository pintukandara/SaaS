import Brand from './LandingPage/Brand';

// This board is an example, so it uses local sample tasks rather than API data.
const columns = [
    {
        id: 'todo',
        title: 'To do',
        dotClass: 'bg-gray-400',
        tasks: [
            { id: 'homepage-copy', title: 'Write homepage copy', initials: 'JD' },
            { id: 'workspace', title: 'Set up workspace', initials: 'MK' },
        ],
    },
    {
        id: 'in-progress',
        title: 'In progress',
        dotClass: 'bg-[#6d28d9]',
        tasks: [
            { id: 'login-page', title: 'Build login page', initials: 'AS' },
        ],
    },
    {
        id: 'done',
        title: 'Done',
        dotClass: 'bg-green-500',

        tasks: [
            { id: 'navigation', title: 'Review navigation', initials: 'TL' },
        ],
    },
];

export default function LoginPreview() {
    return (
        <aside
            aria-labelledby='login-preview-heading'
            className='hidden w-[55%] min-w-0 flex-col bg-gray-100 px-8 py-8 lg:flex xl:px-10 2xl:px-12'
        >
            <div className='mx-auto flex w-full max-w-[760px] flex-1 flex-col'>
                <div>
                    <Brand />
                </div>

                <div className='flex flex-1 flex-col justify-center py-10'>
                    <h2
                        id='login-preview-heading'
                        className='text-4xl font-bold leading-tight tracking-tight text-gray-950 xl:text-5xl 2xl:text-[56px]'
                    >
                        Your team’s work,<br />
                        together.
                    </h2>
                    <p className='mt-4 text-lg leading-relaxed text-gray-600 xl:text-xl'>
                        Manage projects, tasks, and progress in one place.
                    </p>

                    <section
                        aria-labelledby='example-project-title'
                        className='mt-10 rounded-2xl border border-gray-300 bg-white p-4 xl:p-5'
                    >
                        <p className='text-sm font-medium text-gray-600'>Example project</p>
                        <h3
                            id='example-project-title'
                            className='mt-1 text-2xl font-bold tracking-tight text-gray-950'
                        >
                            Website launch
                        </h3>

                        <div className='mt-6 grid grid-cols-3 gap-2.5 xl:gap-3'>
                            {columns.map((column) => (
                                <section
                                    key={column.id}
                                    aria-labelledby={`preview-${column.id}`}
                                    className='min-h-[292px] min-w-0 rounded-lg bg-gray-50 p-2 xl:p-3'
                                >
                                    <div className='mb-3 flex items-center gap-2'>
                                        <span
                                            aria-hidden='true'
                                            className={`size-2 shrink-0 rounded-full ${column.dotClass}`}
                                        />
                                        <h4
                                            id={`preview-${column.id}`}
                                            className='flex-1 whitespace-nowrap text-xs font-semibold text-gray-950 xl:text-sm'
                                        >
                                            {column.title}
                                        </h4>
                                        <span className='flex size-5 shrink-0 items-center justify-center rounded-full bg-gray-200 text-xs font-medium text-gray-600 xl:size-6'>
                                            {column.tasks.length}
                                        </span>
                                    </div>

                                    <ul className='space-y-3'>
                                        {column.tasks.map((task) => (
                                            <li
                                                key={task.id}
                                                className='flex min-h-[104px] flex-col justify-between gap-3 rounded-lg border border-gray-200 bg-white p-3'
                                            >
                                                <p className='text-xs font-semibold leading-5 text-gray-950 xl:text-sm'>
                                                    {task.title}
                                                </p>
                                                <div className='flex items-center justify-between'>
                                                    <span
                                                        aria-label={`Assignee initials: ${task.initials}`}
                                                        className='flex size-7 items-center justify-center rounded-full bg-gray-100 text-xs font-medium text-gray-600'
                                                    >
                                                        {task.initials}
                                                    </span>
                                                    <span
                                                        aria-hidden='true'
                                                        className={`size-2 shrink-0 rounded-full ${column.dotClass}`}
                                                    />
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </aside>
    );
}
