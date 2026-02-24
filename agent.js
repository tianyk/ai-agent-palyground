import { query } from '@anthropic-ai/claude-agent-sdk';

// 智能体循环：在 Claude 工作时流式传输消息
for await (const message of query({
    prompt: 'Review utils.py for bugs that would cause crashes. Fix any issues you find.',
    options: {
        allowedTools: ['Read', 'Edit', 'Glob'],  // Claude 可以使用的工具
        permissionMode: 'acceptEdits'            // 自动批准文件编辑
    }
})) {
    // 打印人类可读的输出
    if (message.type === 'assistant' && message.message?.content) {
        for (const block of message.message.content) {
            if ('text' in block) {
                console.log(block.text);             // Claude 的推理
            } else if ('name' in block) {
                console.log(`Tool: ${block.name}`);  // 正在调用的工具
            }
        }
    } else if (message.type === 'result') {
        console.log(`Done: ${message.subtype}`); // 最终结果
    }
}
