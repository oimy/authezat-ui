import type { Server } from '@apis/server/server.models';

export default function ServerSpecPartial({ server, endpointCount }: { server: Server; endpointCount: number }) {
    return (
        server && (
            <article className={'w-lg flex flex-col ps-12 gap-10'}>
                <div>
                    <p className={'text-2xl font-medium'}>기본</p>
                    <table className="border-separate border-spacing-y-2">
                        <thead>
                            <tr>
                                <th className="w-24"></th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>이름</td>
                                <td>{server.name}</td>
                            </tr>
                            <tr>
                                <td>버전</td>
                                <td>{server.version}</td>
                            </tr>
                            <tr>
                                <td>호스트</td>
                                <td>{server.url}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div>
                    <p className={'text-2xl font-medium'}>통계</p>
                    <table className="border-separate border-spacing-y-2">
                        <thead>
                            <tr>
                                <th className="w-24"></th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>엔드포인트</td>
                                <td>{endpointCount.toLocaleString()} 개</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </article>
        )
    );
}
