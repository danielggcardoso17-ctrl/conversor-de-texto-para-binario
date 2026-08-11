const textInput = document.querySelector('#text-input');
const binaryInput = document.querySelector('#binary-input');
const binaryOutput = document.querySelector('#binary-output');
const textOutput = document.querySelector('#text-output');
const emptyMessage = 'O resultado surgirá neste espaço.';

function textToBinary(text) {
    return Array.from(new TextEncoder().encode(text), (byte) =>
        byte.toString(2).padStart(8, '0')
    ).join(' ');
}

function binaryToText(binary) {
    const normalized = binary.trim().replace(/\s+/g, ' ');

    if (!normalized) return '';

    const groups = normalized.split(' ');
    const invalidGroup = groups.some((group) => !/^[01]{8}$/.test(group));

    if (invalidGroup) {
        throw new Error('Use apenas grupos de 8 dígitos, separados por espaços.');
    }

    const bytes = Uint8Array.from(groups, (group) => parseInt(group, 2));
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

function setResult(element, value, isError = false) {
    element.textContent = value || emptyMessage;
    element.classList.toggle('result--error', isError);
}

function updateCounters() {
    const textLength = Array.from(textInput.value).length;
    const digitLength = binaryInput.value.replace(/\s/g, '').length;
    document.querySelector('#text-count').textContent = `${textLength} ${textLength === 1 ? 'caractere' : 'caracteres'}`;
    document.querySelector('#binary-count').textContent = `${digitLength} ${digitLength === 1 ? 'dígito' : 'dígitos'}`;
}

document.querySelector('#to-binary').addEventListener('click', () => {
    setResult(binaryOutput, textToBinary(textInput.value));
});

document.querySelector('#to-text').addEventListener('click', () => {
    try {
        setResult(textOutput, binaryToText(binaryInput.value));
    } catch (error) {
        setResult(textOutput, error.message, true);
    }
});

document.querySelectorAll('[data-clear]').forEach((button) => {
    button.addEventListener('click', () => {
        const isText = button.dataset.clear === 'text';
        const input = isText ? textInput : binaryInput;
        const output = isText ? binaryOutput : textOutput;
        input.value = '';
        setResult(output, '');
        updateCounters();
        input.focus();
    });
});

document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', async () => {
        const output = document.querySelector(`#${button.dataset.copy}`);
        if (!output.textContent || output.textContent === emptyMessage || output.classList.contains('result--error')) return;

        try {
            await navigator.clipboard.writeText(output.textContent);
        } catch {
            const temporaryInput = document.createElement('textarea');
            temporaryInput.value = output.textContent;
            temporaryInput.style.position = 'fixed';
            temporaryInput.style.opacity = '0';
            document.body.appendChild(temporaryInput);
            temporaryInput.select();
            document.execCommand('copy');
            temporaryInput.remove();
        }

        const originalText = button.textContent;
        button.textContent = 'Copiado!';
        window.setTimeout(() => { button.textContent = originalText; }, 1600);
    });
});

textInput.addEventListener('input', updateCounters);
binaryInput.addEventListener('input', updateCounters);

[textInput, binaryInput].forEach((input) => {
    input.addEventListener('keydown', (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
            const button = input === textInput ? '#to-binary' : '#to-text';
            document.querySelector(button).click();
        }
    });
});
