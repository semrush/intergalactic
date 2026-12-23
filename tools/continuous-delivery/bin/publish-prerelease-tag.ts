#!/usr/bin/env tsm

import process from 'process';

/**
 * Usage: publish-prerelease-tag [ui|icon|illustration|flags]
 */
import { publishPrereleaseTag } from '../index';

const [,, pack] = process.argv;

await publishPrereleaseTag(pack);
