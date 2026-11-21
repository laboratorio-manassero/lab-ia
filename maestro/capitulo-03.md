# Capítulo 3: El Generador Infinitesimal de Dilaciones y su Diagonalización Espectral

## 3.1 El Operador de Dilación en el Espacio $L^2(J, dx)$
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, derivado en los capítulos precedentes, consideramos el operador diferencial de primer orden asociado a la simetría de escala sobre la recta real positiva.

### Definición 3.1 (Generador Infinitesimal de Dilaciones)
Definimos el operador de dilación formal $A_0: \mathcal{D}(A_0) \subset L^2(J, dx) \to L^2(J, dx)$ con dominio denso $\mathcal{D}(A_0) = C_c^\infty(J)$ mediante la expresión:
$$A_0 \varphi(x) := -i x \frac{d\varphi}{dx}(x) - \frac{i}{2} \varphi(x), \quad \varphi \in C_c^\infty(J).$$

---

## 3.2 Simetría y Equivalencia Unitaria Espectral
Establecemos la diagonalización del operador $A_0$ bajo la acción del isomorfismo unitario de Mellin $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ introducido en el Teorema 2.3.

### Teorema 3.1 (Autoadjunticidad y Diagonalización de Mellin)
El operador $A_0$ es simétrico en $L^2(J, dx)$. Su clausura $A = \overline{A_0}$ es un operador autoadjunto en $L^2(J, dx)$ unitariamente equivalente al operador de multiplicación $M_\gamma$ en $L^2(\mathbb{R}, d\gamma)$, definido por $(M_\gamma h)(\gamma) = \gamma h(\gamma)$ con dominio $\mathcal{D}(M_\gamma) = \{ h \in L^2(\mathbb{R}, d\gamma) \mid \gamma h(\gamma) \in L^2(\mathbb{R}, d\gamma) \}$. Se cumple idénticamente la relación operacional:
$$\mathcal{M}_{1/2} A \mathcal{M}_{1/2}^* = M_\gamma.$$

#### Demostración
Sean $\varphi, \psi \in C_c^\infty(J)$. Aplicando integración por partes sobre el soporte compacto $\operatorname{supp}(\varphi) \cap \operatorname{supp}(\psi) \subset (0, \infty)$:
$$\langle A_0 \varphi, \psi \rangle_{L^2(J)} = \int_0^\infty \left( -i x \varphi'(x) - \frac{i}{2} \varphi(x) \right) \overline{\psi(x)} \, dx = -i \int_0^\infty x \varphi'(x) \overline{\psi(x)} \, dx - \frac{i}{2} \langle \varphi, \psi \rangle_{L^2(J)}.$$
Integrando por partes el primer sumando $-i \int_0^\infty \varphi'(x) [x \overline{\psi(x)}] \, dx$, los términos de frontera se anulan en $0$ y $\infty$:
$$-i \left[ x \varphi(x) \overline{\psi(x)} \right]_0^\infty + i \int_0^\infty \varphi(x) \frac{d}{dx} \left( x \overline{\psi(x)} \right) \, dx = \int_0^\infty \varphi(x) \overline{\left( -i x \psi'(x) - i \psi(x) \right)} \, dx.$$
Sumando el término $-\frac{i}{2} \langle \varphi, \psi \rangle_{L^2(J)}$, obtenemos:
$$\langle A_0 \varphi, \psi \rangle_{L^2(J)} = \int_0^\infty \varphi(x) \overline{\left( -i x \psi'(x) - \frac{i}{2} \psi(x) \right)} \, dx = \langle \varphi, A_0 \psi \rangle_{L^2(J)},$$
demostrando la simetría de $A_0$.

Para evaluar la representación espectral, sea $\varphi \in C_c^\infty(J)$. Aplicando la transformada $\mathcal{M}_{1/2}$:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \left( -i x \varphi'(x) - \frac{i}{2} \varphi(x) \right) x^{-\frac{1}{2} + i \gamma} \, dx.$$
Integrando por partes el término $-i \int_0^\infty \varphi'(x) x^{\frac{1}{2} + i\gamma} \, dx$:
$$-i \left[ \varphi(x) x^{\frac{1}{2} + i\gamma} \right]_0^\infty + i \left( \frac{1}{2} + i\gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i\gamma} \, dx = \left( \frac{i}{2} - \gamma \right) \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i\gamma} \, dx.$$
Añadiendo el sumando $-\frac{i}{2} \int_0^\infty \varphi(x) x^{-\frac{1}{2} + i\gamma} \, dx$, resulta:
$$(\mathcal{M}_{1/2} A_0 \varphi)(\gamma) = \gamma \, (\mathcal{M}_{1/2} \varphi)(\gamma) = (M_\gamma \mathcal{M}_{1/2} \varphi)(\gamma).$$
Puesto que $\mathcal{M}_{1/2}$ es unitario y $C_c^\infty(J)$ es subespacio denso, la extensión autoadjunta $A = \mathcal{M}_{1/2}^* M_\gamma \mathcal{M}_{1/2}$ posee espectro puramente continuo $\sigma(A) = \mathbb{R}$. ◼