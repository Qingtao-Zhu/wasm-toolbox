// vendor 入口：把三条转换路径需要的库打包成单文件 IIFE，暴露 window.__pandocLib
import { marked } from 'marked';
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle,
  ExternalHyperlink, PageOrientation
} from 'docx';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

const libs = { marked, docx: { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell, WidthType, BorderStyle, ExternalHyperlink, PageOrientation }, TurndownService, gfm };
window.__pandocLib = libs;
