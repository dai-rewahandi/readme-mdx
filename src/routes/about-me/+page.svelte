<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import Icon from '@iconify/svelte';
	import { onMount } from 'svelte';

	onMount(async () => {
		const gsapModule = await import('gsap');
		const gsap = gsapModule.default;

		gsap.from('.detail > *', {
			opacity: 0,
			y: 100,
			stagger: 0.2,
			ease: 'power2.inOut'
		});
	});
</script>

<Seo
	title="Tentang Saya — Dai Rewahandi"
	description="Profil Dai Rewahandi: perjalanan di bidang fotografi, pemrograman, akuntansi, serta ketertarikan pada sejarah militer dan mekanika senjata api."
	type="profile"
/>

<div class="grow">
	<article class="about detail">
		<header>
			<h1>About Me</h1>
			<p>
				Dai Rewahandi — Photographer, Full-Stack Web Developer, Accountant &amp; Military
				Enthusiast.
			</p>
		</header>

		<section aria-label="Personal Introduction">
			<p>
				Saya Dai Rewahandi, berasal dari Tasikmalaya dan saat ini tinggal di Tangerang. Saya seorang
				photographer, full-stack web developer, accountant, serta firearms and military enthusiast.
				Perjalanan saya mendalami berbagai bidang tersebut tumbuh dari rasa ingin tahu tentang
				bagaimana sesuatu bekerja, bagaimana sebuah proses dibangun, dan bagaimana detail kecil
				dapat memengaruhi hasil akhir.
			</p>
		</section>

		<section aria-label="Programming and Technology">
			<h2>Programming & Technology</h2>

			<p>
				Perjalanan saya dalam dunia pemrograman berawal dari keinginan mengisi waktu luang di tengah
				rutinitas yang sebelumnya jauh dari dunia teknologi. Menulis kode kemudian menjadi aktivitas
				yang menyenangkan untuk melatih logika, merancang antarmuka, dan memahami bagaimana sebuah
				sistem bekerja.
			</p>

			<p>
				Kehadiran AI dalam dunia pengembangan perangkat lunak membawa perspektif baru dalam cara
				saya belajar dan berkarya. Saya menghargai efisiensi dan kemudahan yang ditawarkan
				otomatisasi, tetapi tetap menikmati proses membangun sesuatu dari nol, bereksperimen, dan
				memahami setiap komponen di baliknya.
			</p>

			<p>
				Dalam bidang teknologi, saya terbiasa bekerja dengan Linux dan lingkungan berbasis terminal.
				Saya senang mengeksplorasi pengembangan web, mulai dari membangun berbagai tools hingga
				bereksperimen dengan simulasi 3D.
			</p>
			<a
				href="https://github.com/dai-rewahandi"
				aria-label="GitHub"
				class="flex items-center gap-2 text-black"
			>
				<Icon icon="line-md:github" /> dai-rewahandi
			</a>
		</section>

		<section aria-label="Photography">
			<h2>Photography</h2>

			<p>
				Saya mendalami fotografi, terutama dalam menangkap momen, mengeksplorasi komposisi, serta
				memahami bagaimana cahaya dan perspektif membentuk sebuah visual. Portofolio foto saya
				tersedia di
				<a href="https://gallery.dairewahandi.or.id">gallery.dairewahandi.or.id</a>.
			</p>
			<a
				href="https://instagram.com/de_fotograph"
				aria-label="Instagram"
				class="flex items-center gap-2 text-black"
			>
				<Icon icon="line-md:instagram" /> de_fotograph
			</a>
		</section>

		<section aria-label="Military and Firearms">
			<h2>Military & Firearms</h2>

			<p>
				Di luar dunia teknologi dan fotografi, saya mendalami sejarah militer, doktrin,
				persenjataan, mekanika senjata api, balistik, dan konfigurasi perlengkapan militer. Saya
				mempelajari prinsip rekayasa, presisi, serta keandalan yang diterapkan dalam sistem
				pertahanan dan teknologi militer.
			</p>
		</section>

		<section aria-label="Accounting">
			<h2>Accounting</h2>

			<p>
				Latar belakang saya di bidang akuntansi juga membentuk ketelitian serta kebiasaan berpikir
				terstruktur dalam pengolahan informasi dan proses analitis.
			</p>
		</section>

		<section aria-label="Personal Perspective">
			<h2>Perspective</h2>

			<p>
				Bagi saya, fotografi, pemrograman, akuntansi, eksperimen perangkat keras dan perangkat
				lunak, serta kajian militer memiliki satu benang merah: rasa ingin tahu terhadap detail,
				struktur, mekanisme, dan prinsip yang membuat sesuatu dapat bekerja secara efektif dan
				andal.
			</p>
		</section>
	</article>
</div>
