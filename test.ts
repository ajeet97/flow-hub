import _ from 'lodash';

const items = [{ a: 'aa', b: 'bb' }, { a: 'aa', b: 'bb2' }, { a: 'aa2', b: 'bb3' }, { a: 'aa3', b: 'bb2' }];
const result = _.chain(items)
    .groupBy('a')
    .values()
    .value();
console.log(result);