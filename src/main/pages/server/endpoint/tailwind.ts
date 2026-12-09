export const styles = {
    page: 'flex h-full w-full flex-col gap-[22px] overflow-auto px-[38px] py-8 text-[#202b3c] max-[1050px]:p-6 max-[650px]:gap-4 max-[650px]:p-[20px_14px]',
    pageHeader:
        'flex items-center justify-between gap-6 max-[650px]:items-start max-[650px]:flex-col',
    eyebrow: 'mb-[5px] text-[11px] font-bold tracking-[1.5px] text-[#7a8aa0]',
    title: 'm-0 text-[26px] font-bold tracking-[-0.8px] text-[#182538]',
    subtitle: 'mt-[6px] text-[13px] text-[#7a8798]',
    pageError:
        'm-0 rounded-[9px] border border-[#f4d0cf] bg-[#fff7f6] px-[13px] py-[10px] text-xs text-[#b94d48]',
    summary:
        'flex min-h-[82px] items-center gap-7 rounded-2xl border border-[#e8edf3] bg-[linear-gradient(110deg,#f8fbff_0%,#fff_70%)] px-5 py-[14px] max-[650px]:flex-wrap max-[650px]:gap-[15px]',
    serverIdentity: 'flex min-w-0 flex-1 items-center gap-3 max-[650px]:basis-full',
    serverMark:
        'grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[13px] bg-[#eaf2ff] text-xs font-extrabold text-[#326ed1]',
    stat: 'flex min-w-[120px] flex-col gap-1 border-l border-[#e7edf4] pl-6 max-[650px]:min-w-[100px] max-[650px]:border-0 max-[650px]:pl-0 [&_strong]:text-[19px] [&_strong]:text-[#24334a] [&_span]:text-[11px] [&_span]:text-[#8390a0]',
    serverVersion: 'rounded-lg bg-[#f0f3f8] px-[10px] py-[6px] text-[11px] font-semibold text-[#65758b]',
    workspace:
        'grid min-h-0 flex-1 grid-cols-[minmax(0,1.5fr)_minmax(320px,0.9fr)] gap-5 max-[1050px]:grid-cols-1',
    catalog:
        'flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e8edf3] bg-white p-[22px] shadow-[0_4px_16px_rgb(22_46_78_/_3%)] max-[1050px]:min-h-[350px] max-[650px]:p-4',
    studio:
        'flex min-h-0 min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e8edf3] bg-white p-[22px] shadow-[0_4px_16px_rgb(22_46_78_/_3%)] max-[650px]:p-4',
    studioHeader:
        'mb-4 flex items-start justify-between gap-3 [&_h2]:m-0 [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-[#26364d] [&_p]:mt-[5px] [&_p]:text-xs [&_p]:text-[#8a96a5]',
    swaggerMark: 'rounded-md bg-[#eaf5ee] px-2 py-[5px] text-[10px] font-bold text-[#43835a]',
    documentInput:
        'min-h-[220px] flex-1 resize-y rounded-[10px] border border-[#e4eaf1] bg-[#fbfcfe] p-[13px] font-mono text-[11px] leading-[1.65] text-[#455369] outline-none focus:border-[#9dbcf0] focus:ring-[3px] focus:ring-[#447ede]/10',
    primaryButton:
        'inline-flex min-h-[38px] items-center justify-center gap-[7px] rounded-lg border border-transparent bg-[#326fd2] px-[13px] text-xs font-[650] text-white shadow-none disabled:opacity-50',
    secondaryButton:
        'inline-flex min-h-[38px] items-center justify-center gap-[7px] rounded-lg border border-[#e4eaf1] bg-white px-[13px] text-xs font-[650] text-[#63748b] shadow-none',
    studioHint: 'mt-[10px] text-[11px] leading-[1.6] text-[#919cab]',
    studioSubtitle: 'mt-[5px] text-xs text-[#8a96a5]',
    studioError: 'mt-[10px] text-[11px] text-[#b94d48]',
    preview: 'flex min-h-0 flex-1 flex-col gap-[14px] overflow-y-auto',
    previewSection: 'flex flex-col gap-2',
    previewTitle: 'flex items-center justify-between text-[11px] font-bold text-[#526177]',
    previewList: 'm-0 flex list-none flex-col gap-1 p-0',
    previewRow:
        'flex min-w-0 items-center gap-2 rounded-[7px] bg-[#f8fafc] px-[9px] py-2 text-[11px] text-[#425168] [&_input]:accent-[#3974d4]',
    path: 'min-w-0 flex-1 overflow-hidden text-ellipsis whitespace-nowrap font-mono',
    methodBadge: 'inline-block min-w-12 rounded px-[5px] py-[3px] text-center text-[8px] font-extrabold text-white',
    methodGet: 'bg-[#4482df]',
    methodPost: 'bg-[#2a9c74]',
    methodPut: 'bg-[#bd8a43]',
    methodPatch: 'bg-[#8c69bf]',
    methodDelete: 'bg-[#d65b57]',
    methodHead: 'bg-[#65748b]',
    methodOptions: 'bg-[#65748b]',
    previewActions: 'flex gap-2 pt-1',
    emptyPreview: 'rounded-lg bg-[#f7f9fc] p-[14px] text-[11px] leading-[1.6] text-[#8793a2]',
    catalogHeader:
        'mb-[18px] flex items-center justify-between gap-3 [&_h2]:m-0 [&_h2]:text-base [&_h2]:font-bold [&_h2]:text-[#26364d] [&_p]:mt-[5px] [&_p]:text-xs [&_p]:text-[#8a96a5]',
    count: 'rounded-full bg-[#f0f4fa] px-[9px] py-[5px] text-[11px] font-bold text-[#63748b]',
    toolbar: 'mb-3 flex flex-wrap items-center gap-3',
    search:
        'flex h-[38px] min-w-[190px] flex-1 items-center gap-2 rounded-[9px] border border-[#e6ebf1] bg-[#fbfcfe] px-[11px] [&_svg]:h-[15px] [&_svg]:w-[15px] [&_svg]:shrink-0 [&_svg]:opacity-[0.48] [&_input]:w-full [&_input]:border-0 [&_input]:bg-transparent [&_input]:text-xs [&_input]:text-[#29374a] [&_input]:outline-none',
    filters: 'flex flex-wrap gap-1 [&_button]:min-w-[34px] [&_button]:rounded-[7px] [&_button]:border-0 [&_button]:bg-transparent [&_button]:px-2 [&_button]:py-[6px] [&_button]:text-[10px] [&_button]:font-bold [&_button]:text-[#8491a2] [&_button]:shadow-none',
    sortControl: 'flex items-center gap-2 whitespace-nowrap text-[10px] font-semibold text-[#8491a2]',
    sortSelect: 'h-[34px] max-w-full rounded-[7px] border border-[#e6ebf1] bg-white px-2 text-[10px] text-[#526177] outline-none focus:border-[#9dbcf0]',
    filterActive: '!bg-[#eaf1ff] !text-[#356fd0]',
    emptyServer:
        'flex min-h-[300px] flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-[#dce4ee] bg-[#fbfcfe] p-6 text-center [&_h2]:mb-1 [&_h2]:mt-4 [&_h2]:text-base [&_h2]:text-[#27364a] [&_p]:text-xs [&_p]:text-[#8793a2] [&>span:last-child]:text-xs [&>span:last-child]:text-[#8793a2]',
    emptyIcon: 'grid h-12 w-12 place-items-center rounded-[15px] bg-[#eaf2ff] text-2xl text-[#3974d4]',
    detailSection:
        'min-w-0 [&_h3]:mb-[10px] [&_h3]:mt-0 [&_h3]:text-[13px] [&_h3]:font-bold [&_h3]:text-[#2d3b50]',
    emptyState: 'm-0 p-[10px] text-[11px] text-[#929eac]',
    tableWrap: 'overflow-x-auto rounded-[9px] border border-[#e9edf2]',
    fieldTable:
        'w-full border-collapse text-[11px] text-[#566478] [&_th]:border-b [&_th]:border-[#edf0f4] [&_th]:bg-[#f8fafc] [&_th]:px-[10px] [&_th]:py-[9px] [&_th]:text-left [&_th]:text-[10px] [&_th]:font-semibold [&_th]:text-[#8490a0] [&_td]:border-b [&_td]:border-[#edf0f4] [&_td]:px-[10px] [&_td]:py-[9px] [&_td]:text-left [&_tr:last-child_td]:border-b-0 [&_code]:text-[#576c89] max-[550px]:[&_th]:px-[6px] max-[550px]:[&_td]:px-[6px] max-[550px]:[&_th]:py-2 max-[550px]:[&_td]:py-2',
    required: 'ml-[6px] text-[9px] text-[#d46b61]',
    schemaBlock:
        'mt-2 rounded-[9px] border border-[#e9edf2] bg-[#fbfcfe] p-[11px] [&>span]:text-[10px] [&>span]:font-semibold [&>span]:text-[#607087] [&_pre]:mt-[9px] [&_pre]:max-h-[250px] [&_pre]:overflow-auto [&_pre]:rounded-md [&_pre]:bg-[#f2f5f9] [&_pre]:p-[10px] [&_pre]:text-[10px] [&_pre]:leading-[1.6] [&_pre]:text-[#46566d] [&_pre]:whitespace-pre-wrap [&_pre]:break-words',
    responseBlock:
        'mt-2 rounded-[9px] border border-[#e9edf2] bg-[#fbfcfe] p-[11px] [&>div]:flex [&>div]:flex-wrap [&>div]:items-center [&>div]:gap-2 [&>div]:text-[10px] [&>div]:text-[#788699] [&_strong]:text-xs [&_strong]:text-[#318263] [&_pre]:mt-[9px] [&_pre]:max-h-[250px] [&_pre]:overflow-auto [&_pre]:rounded-md [&_pre]:bg-[#f2f5f9] [&_pre]:p-[10px] [&_pre]:text-[10px] [&_pre]:leading-[1.6] [&_pre]:text-[#46566d] [&_pre]:whitespace-pre-wrap [&_pre]:break-words',
    roleHint: '-mt-1 mb-[10px] text-[11px] leading-[1.7] text-[#7d8999]',
    roleList: 'm-0 flex list-none flex-col gap-[6px] p-0 [&_li]:flex [&_li]:min-h-[38px] [&_li]:items-center [&_li]:justify-between [&_li]:gap-3 [&_li]:rounded-lg [&_li]:border [&_li]:border-[#e9edf2] [&_li]:px-[10px] [&_li]:py-[7px] [&_li]:text-[11px] [&_li]:text-[#46566c] [&_button]:rounded [&_button]:border-0 [&_button]:bg-transparent [&_button]:px-[7px] [&_button]:py-1 [&_button]:text-[10px] [&_button]:text-[#bf605a] [&_button]:shadow-none',
    systemRole: 'rounded bg-[#f0f3f7] px-[6px] py-[3px] text-[9px] text-[#7a8798]',
    addRole:
        'mt-[9px] flex gap-[7px] [&_select]:min-w-0 [&_select]:flex-1 [&_select]:rounded-[7px] [&_select]:border [&_select]:border-[#e2e8ef] [&_select]:bg-white [&_select]:px-[10px] [&_select]:py-2 [&_select]:text-[11px] [&_select]:text-[#4a596e] [&_button]:rounded-[7px] [&_button]:bg-[#326fd2] [&_button]:px-3 [&_button]:text-[11px] [&_button]:text-white [&_button]:shadow-none [&_button:disabled]:opacity-45',
    error: 'mt-2 text-[11px] text-[#b94d48]',
    backdrop: 'fixed inset-0 z-50 flex animate-sidebar-fade justify-end bg-[rgb(22_34_52_/_28%)]',
    sidebarPanel:
        'flex h-full w-[min(680px,92vw)] animate-sidebar-slide flex-col bg-white shadow-[-16px_0_42px_rgb(22_34_52_/_13%)]',
    sidebarHeader:
        'flex min-h-[76px] items-center justify-between gap-4 border-b border-[#e9edf2] px-6 py-[18px] max-[550px]:px-4',
    sidebarEndpointHeading: 'flex min-w-0 items-center gap-[11px] [&_code]:overflow-hidden [&_code]:text-ellipsis [&_code]:whitespace-nowrap [&_code]:text-[13px] [&_code]:text-[#29374a]',
    sidebarMethodBadge: 'min-w-[50px] rounded-[5px] px-[7px] py-[5px] text-center text-[9px] font-extrabold text-white',
    sidebarCloseButton: 'h-[34px] w-[34px] rounded-lg bg-[#f3f5f8] p-0 text-2xl leading-none text-[#6d7a8b] shadow-none',
    sidebarContent:
        'flex flex-1 flex-col gap-[23px] overflow-y-auto p-6 max-[550px]:px-4 [&_h2]:mb-[7px] [&_h2]:mt-3 [&_h2]:text-[21px] [&_h2]:font-bold [&_h2]:text-[#25364d]',
    intro: 'pb-[5px] [&_p]:m-0 [&_p]:whitespace-pre-wrap [&_p]:text-xs [&_p]:leading-[1.7] [&_p]:text-[#7d8999]',
    tags: 'flex flex-wrap gap-[6px] [&_span]:rounded-md [&_span]:bg-[#f1f4f8] [&_span]:px-2 [&_span]:py-[5px] [&_span]:text-[10px] [&_span]:text-[#69798f]',
    schemaLabel: 'text-[10px] font-semibold text-[#607087]',
    responseMeta: 'flex flex-wrap items-center gap-2 text-[10px] text-[#788699] [&_strong]:text-xs [&_strong]:text-[#318263]',
    roleListEmpty: 'min-h-[38px] border border-[#e9edf2] px-[10px] py-[7px] text-[11px] text-[#929eac]',
} as const;
