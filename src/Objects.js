export function personUpdate(data) {
    if (data.gender === 'female') {
        if (data.hasOwnProperty('age')) {
            delete data.age;
        }
    } else if (data.gender === 'male') {
        if (!data.hasOwnProperty('income')) {
            data.income = 100000;
        }
    }
    return data;
}

export function objectFieldsList(obj1, obj2, obj3) {
    const keys = new Set();

    for (let key in obj1) {
        if (obj1.hasOwnProperty(key)) keys.add(key);
    }
    for (let key in obj2) {
        if (obj2.hasOwnProperty(key)) keys.add(key);
    }
    for (let key in obj3) {
        if (obj3.hasOwnProperty(key)) keys.add(key);
    }

    return Array.from(keys).sort();
}

function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map((item) => deepClone(item));
    }

    const cloned = {};
    for (let key in obj) {
        if (obj.hasOwnProperty(key)) {
            cloned[key] = deepClone(obj[key]);
        }
    }
    return cloned;
}

export function objectClone(obj, count) {
    const result = [];
    for (let i = 0; i < count; i++) {
        const clone = deepClone(obj);
        clone.id = i;
        result.push(clone);
    }
    return result;
}
