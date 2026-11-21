# Capítulo 3: Representación Espectral Diagonal en el Espacio Dual de Mellin

## 3.1 El Operador Espectral Libre en el Espacio Dual
Sea $\mathcal{H}_{\mathcal{M}} = L^2(\mathbb{R}, d\gamma)$ el espacio de Hilbert dual obtenido mediante la transformada de Mellin unitaria $\mathcal{M}_{1/2} = \mathcal{F} \circ W$ definida en el Capítulo 2. Definimos el operador de multiplicación espectral libre $H_{\mathcal{M}}: \mathcal{D}(H_{\mathcal{M}}) \subset \mathcal{H}_{\mathcal{M}} \to \mathcal{H}_{\mathcal{M}}$ mediante la acción:
$$(H_{\mathcal{M}} \psi)(\gamma) := \left( \gamma^2 + \frac{1}{4} \right) \psi(\gamma),$$
con dominio maximal denso constituido por el espacio de Sobolev espectral de orden 2:
$$\mathcal{D}(H_{\mathcal{M}}) = \left\{ \psi \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \left(\gamma^2 + \frac{1}{4}\right) \psi(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\}.$$

---

## 3.2 Estructura Espectral del Operador Libre

### Teorema 3.1 (Autoadjunticidad y Espectro Continuo del Operador Libre)
El operador espectral $H_{\mathcal{M}}$ es autoadjunto y estrictamente positivo sobre $\mathcal{H}_{\mathcal{M}}$. Su espectro es puramente continuo y está dado por el semi-intervalo real:
$$\sigma(H_{\mathcal{M}}) = \sigma_{\operatorname{cont}}(H_{\mathcal{M}}) = \left[ \frac{1}{4}, \infty \right), \quad \sigma_p(H_{\mathcal{M}}) = \emptyset.$$

#### Demostración
Puesto que la función multiplicadora $m(\gamma) = \gamma^2 + \frac{1}{4}$ es real, continua y satisface la cota inferior $m(\gamma) \ge \frac{1}{4}$ para todo $\gamma \in \mathbb{R}$, el operador de multiplicación asignado $H_{\mathcal{M}} = M_m$ es simétrico sobre su dominio $\mathcal{D}(H_{\mathcal{M}})$. Para demostrar la autoadjunticidad $H_{\mathcal{M}}^* = H_{\mathcal{M}}$, sea $\phi \in \mathcal{D}(H_{\mathcal{M}}^*)$. Por la definición del adjunto en espacios de Hilbert, existe una única función $\chi \in \mathcal{H}_{\mathcal{M}}$ tal que para todo $\psi \in \mathcal{D}(H_{\mathcal{M}})$ se cumple:
$$\langle H_{\mathcal{M}} \psi, \phi \rangle_{L^2(\mathbb{R})} = \langle \psi, \chi \rangle_{L^2(\mathbb{R})}.$$
Expresando la identidad funcional mediante la integral de Lebesgue:
$$\int_{-\infty}^\infty \left(\gamma^2 + \frac{1}{4}\right) \psi(\gamma) \overline{\phi(\gamma)} \, d\gamma = \int_{-\infty}^\infty \psi(\gamma) \overline{\chi(\gamma)} \, d\gamma.$$
Dado que $C_c^\infty(\mathbb{R})$ es denso en $L^2(\mathbb{R}, d\gamma)$, la relación anterior implica la igualdad casi en todas partes $\chi(\gamma) = \left(\gamma^2 + \frac{1}{4}\right) \phi(\gamma)$. Como $\chi \in L^2(\mathbb{R}, d\gamma)$, se sigue directamente que $\phi \in \mathcal{D}(H_{\mathcal{M}})$ y $H_{\mathcal{M}}^* \phi = H_{\mathcal{M}} \phi$, garantizando que $H_{\mathcal{M}}$ es autoadjunto.

El espectro de un operador de multiplicación por una función continua coincide con la clausura de la imagen esencial de dicha función. Dado que $m(\mathbb{R}) = [1/4, \infty)$ y la medida de Lebesgue de cualquier punto unitario $\{\gamma_0\}$ es nula, no existen autovalores discretos en el espacio de Hilbert separable, concluyendo que $\sigma_p(H_{\mathcal{M}}) = \emptyset$ y $\sigma(H_{\mathcal{M}}) = [1/4, \infty)$. ◼