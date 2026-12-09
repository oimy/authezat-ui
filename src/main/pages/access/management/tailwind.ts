export const styles = {
    page: 'flex h-full w-full flex-col gap-6 overflow-auto p-[30px_34px] text-[#202b3c] max-[760px]:gap-[18px] max-[760px]:p-[20px_14px]',
    pageHeader: 'flex flex-wrap items-end justify-between gap-5',
    eyebrow: 'mb-[5px] text-[11px] font-bold tracking-[1.5px] text-[#7a8aa0]',
    title: 'm-0 text-[25px] font-bold tracking-[-0.8px] text-[#182538]',
    subtitle: 'mt-[6px] text-[13px] text-[#7a8798]',
    sectionGrid:
        'grid min-h-0 flex-1 grid-cols-1 items-start gap-4 min-[761px]:grid-cols-2 min-[1101px]:grid-cols-3',
    gridError:
        'col-span-full m-0 rounded-[9px] border border-[#f4d0cf] bg-[#fff7f6] px-[13px] py-[10px] text-[11px] text-[#b94d48]',
    panel: 'flex min-h-[340px] min-w-0 flex-col gap-[15px] rounded-[15px] border border-[#e8edf3] bg-white p-[18px] shadow-[0_4px_16px_rgb(22_46_78_/_3%)] max-[760px]:min-h-[250px]',
    panelHeader:
        'flex items-start justify-between gap-[10px] [&_h2]:m-0 [&_h2]:text-[15px] [&_h2]:font-bold [&_h2]:text-[#26364d] [&_p]:mt-[5px] [&_p]:text-[11px] [&_p]:leading-[1.5] [&_p]:text-[#8a96a5]',
    count: 'inline-flex h-[25px] min-w-[25px] items-center justify-center rounded-full bg-[#f0f4fa] px-[7px] text-[10px] font-bold text-[#63748b]',
    search:
        'flex h-9 items-center gap-2 rounded-lg border border-[#e6ebf1] bg-[#fbfcfe] px-[10px] [&_svg]:h-[15px] [&_svg]:w-[15px] [&_svg]:shrink-0 [&_svg]:opacity-45 [&_input]:h-full [&_input]:min-w-0 [&_input]:border-0 [&_input]:bg-transparent [&_input]:p-0 [&_input]:text-[11px] [&_input]:text-[#29374a] [&_input]:shadow-none [&_input]:outline-none',
    list: 'm-0 flex list-none flex-col gap-[7px] p-0',
    item: 'flex min-w-0 items-center justify-between gap-[10px] rounded-[9px] border border-[#edf0f4] bg-white px-[11px] py-[10px] text-left text-xs text-[#39495f]',
    itemButton: 'w-full cursor-pointer transition-colors duration-[140ms] hover:border-[#cbdcf5] hover:bg-[#f6f9ff]',
    itemSelected: 'border-[#cbdcf5] bg-[#f6f9ff]',
    itemMain: 'flex min-w-0 flex-col gap-1',
    itemName: 'overflow-hidden text-ellipsis whitespace-nowrap text-xs font-[650] text-[#34445a]',
    itemCaption: 'text-[10px] text-[#8995a4]',
    status: 'shrink-0 rounded-full bg-[#eff3f8] px-[7px] py-1 text-[9px] font-[650] text-[#718198]',
    statusPending: '!bg-[#fff5df] !text-[#9c7524]',
    statusRejected: '!bg-[#fff0ef] !text-[#b94d48]',
    statusApproved: '!bg-[#eaf5ee] !text-[#43835a]',
    detail:
        'flex flex-col gap-[10px] rounded-[9px] border border-[#e7edf5] bg-[#f8fafc] p-3 [&_p]:m-0 [&_p]:whitespace-pre-wrap [&_p]:text-[11px] [&_p]:leading-[1.6] [&_p]:text-[#718096]',
    empty: 'px-[10px] py-[18px] text-center text-[11px] text-[#939eac]',
    error: 'm-0 text-[11px] text-[#b94d48]',
    actionGroup: 'flex gap-[7px]',
    actionButton:
        'min-h-8 rounded-[7px] border border-[#e1e7ef] bg-white px-[10px] text-[10px] font-[650] text-[#63748b] shadow-none disabled:opacity-50',
    actionPrimary: '!border-[#326fd2] !bg-[#326fd2] !text-white',
    actionDanger: '!border-[#f0d7d4] !text-[#b94d48]',
    modalContent: 'w-[min(460px,82vw)] text-[#26364d]',
    modalHeader: 'mb-[7px] text-xl font-bold',
    modalIntro: 'mb-[18px] list-disc pl-[18px] text-[11px] leading-[1.8] text-[#78869a]',
    modalForm: 'flex flex-col gap-[14px]',
    field:
        'flex flex-col gap-[6px] text-[11px] font-semibold text-[#5d6c80] [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:border-[#e2e8ef] [&_input]:bg-[#fbfcfe] [&_input]:px-[11px] [&_input]:py-[10px] [&_input]:text-xs [&_input]:text-[#29374a] [&_input]:shadow-none [&_input]:outline-none [&_input:focus]:border-[#9dbcf0] [&_input:focus]:ring-[3px] [&_input:focus]:ring-[#447ede]/10 [&_textarea]:w-full [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-[#e2e8ef] [&_textarea]:bg-[#fbfcfe] [&_textarea]:px-[11px] [&_textarea]:py-[10px] [&_textarea]:text-xs [&_textarea]:text-[#29374a] [&_textarea]:shadow-none [&_textarea]:outline-none [&_textarea:focus]:border-[#9dbcf0] [&_textarea:focus]:ring-[3px] [&_textarea:focus]:ring-[#447ede]/10',
    modalActions: 'mt-[5px] flex justify-end gap-2',
} as const;
